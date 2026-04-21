<?php

namespace App\Http\Controllers;

use App\Models\MatchEchecs;
use App\Models\Tournoi;
use Illuminate\Http\Request;

class MatchController extends Controller {

    public function index(Tournoi $tournoi) {
        return response()->json(
            $tournoi->matchs()->with(['joueurBlanc.user', 'joueurNoir.user'])->get()->map(fn($m) => [
                'id'           => $m->id,
                'ronde'        => $m->ronde,
                'joueurBlanc'  => $m->joueurBlanc->user->name,
                'joueurNoir'   => $m->joueurNoir->user->name,
                'resultat'     => $m->resultat,
                'date'         => $m->date_match,
            ])
        );
    }

    public function store(Request $request, Tournoi $tournoi) {
        $data = $request->validate([
            'joueur_blanc_id' => 'required|exists:membres,id',
            'joueur_noir_id'  => 'required|exists:membres,id|different:joueur_blanc_id',
            'resultat'        => 'required|in:1-0,0-1,½-½',
            'ronde'           => 'required|integer|min:1',
            'date_match'      => 'required|date',
        ]);

        $match = MatchEchecs::create([...$data, 'tournoi_id' => $tournoi->id]);
        $match->appliquerElo();

        return response()->json($match, 201);
    }

    public function update(Request $request, Tournoi $tournoi, MatchEchecs $matchEchecs) {
        $data = $request->validate([
            'resultat'   => 'required|in:1-0,0-1,½-½',
            'date_match' => 'sometimes|date',
        ]);

        // Annuler l'ancien ELO avant de recalculer
        $this->annulerElo($matchEchecs);

        $matchEchecs->update($data);
        $matchEchecs->appliquerElo();

        return response()->json($matchEchecs);
    }

    private function annulerElo(MatchEchecs $match): void {
        $blanc = $match->joueurBlanc;
        $noir  = $match->joueurNoir;

        [$scoreB, $scoreN] = match($match->resultat) {
            '1-0'  => [1.0, 0.0],
            '0-1'  => [0.0, 1.0],
            default => [0.5, 0.5],
        };

        // Inverser le calcul ELO
        $kB = $blanc->elo < 2100 ? 32 : ($blanc->elo < 2400 ? 24 : 16);
        $kN = $noir->elo < 2100 ? 32 : ($noir->elo < 2400 ? 24 : 16);
        $expectedB = 1 / (1 + pow(10, ($noir->elo - $blanc->elo) / 400));
        $expectedN = 1 - $expectedB;

        $blanc->update(['elo' => (int) round($blanc->elo - $kB * ($scoreB - $expectedB))]);
        $noir->update(['elo'  => (int) round($noir->elo  - $kN * ($scoreN - $expectedN))]);
    }

    public function destroy(Tournoi $tournoi, MatchEchecs $match) {
        $match->delete();
        return response()->json(['message' => 'Match supprimé.']);
    }
}
