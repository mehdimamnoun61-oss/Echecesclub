<?php

namespace App\Http\Controllers;

use App\Models\Tournoi;
use Illuminate\Http\Request;

class TournoiController extends Controller {

    public function index() {
        return response()->json(
            Tournoi::withCount('membres as nb_participants')->orderByDesc('created_at')->get()
        );
    }

    public function store(Request $request) {
        $data = $request->validate([
            'nom'              => 'required|string',
            'date_debut'       => 'required|date',
            'date_fin'         => 'required|date|after_or_equal:date_debut',
            'lieu'             => 'nullable|string',
            'description'      => 'nullable|string',
            'statut'           => 'in:À venir,En cours,Terminé',
            'max_participants' => 'integer|min:2',
        ]);

        $tournoi = Tournoi::create($data);
        return response()->json($tournoi, 201);
    }

    public function show(Tournoi $tournoi) {
        return response()->json(
            $tournoi->load(['membres.user', 'matchs.joueurBlanc.user', 'matchs.joueurNoir.user'])
        );
    }

    public function update(Request $request, Tournoi $tournoi) {
        $data = $request->validate([
            'nom'              => 'sometimes|string',
            'date_debut'       => 'sometimes|date',
            'date_fin'         => 'sometimes|date',
            'lieu'             => 'nullable|string',
            'description'      => 'nullable|string',
            'statut'           => 'sometimes|in:À venir,En cours,Terminé',
            'max_participants' => 'sometimes|integer|min:2',
        ]);

        $tournoi->update($data);
        return response()->json($tournoi);
    }

    public function destroy(Tournoi $tournoi) {
        $tournoi->delete();
        return response()->json(['message' => 'Tournoi supprimé.']);
    }

    // POST /tournois/{id}/participer
    public function participer(Request $request, Tournoi $tournoi) {
        $membre = $request->user()->membre;

        if (!$membre) {
            return response()->json(['message' => 'Profil membre introuvable.'], 404);
        }
        if ($tournoi->statut !== 'À venir') {
            return response()->json(['message' => 'Les inscriptions sont fermées.'], 422);
        }
        if ($tournoi->membres()->count() >= $tournoi->max_participants) {
            return response()->json(['message' => 'Tournoi complet.'], 422);
        }
        if ($tournoi->membres()->where('membre_id', $membre->id)->exists()) {
            return response()->json(['message' => 'Déjà inscrit.'], 422);
        }

        $tournoi->membres()->attach($membre->id);
        return response()->json(['message' => 'Participation confirmée.']);
    }
}
