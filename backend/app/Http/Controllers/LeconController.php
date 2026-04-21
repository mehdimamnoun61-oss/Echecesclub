<?php

namespace App\Http\Controllers;

use App\Models\Lecon;
use Illuminate\Http\Request;

class LeconController extends Controller {

    public function index(Request $request) {
        $query = Lecon::with('auteur');

        if ($request->niveau) {
            $query->where('niveau', $request->niveau);
        }
        if ($request->categorie) {
            $query->where('categorie', $request->categorie);
        }

        return response()->json($query->latest()->get()->map(fn($l) => [
            'id'            => $l->id,
            'titre'         => $l->titre,
            'contenu'       => $l->contenu,
            'niveau'        => $l->niveau,
            'categorie'     => $l->categorie,
            'auteur'        => $l->auteur->name,
            'dateCreation'  => $l->created_at->format('Y-m-d'),
        ]));
    }

    public function store(Request $request) {
        $data = $request->validate([
            'titre'     => 'required|string',
            'contenu'   => 'required|string',
            'niveau'    => 'required|in:Débutant,Intermédiaire,Avancé',
            'categorie' => 'required|in:Ouverture,Tactique,Finale,Mat,Stratégie',
        ]);

        $lecon = Lecon::create([...$data, 'auteur_id' => $request->user()->id]);
        return response()->json($lecon, 201);
    }

    public function show(Lecon $lecon) {
        return response()->json([
            'id'           => $lecon->id,
            'titre'        => $lecon->titre,
            'contenu'      => $lecon->contenu,
            'niveau'       => $lecon->niveau,
            'categorie'    => $lecon->categorie,
            'auteur'       => $lecon->auteur->name,
            'dateCreation' => $lecon->created_at->format('Y-m-d'),
        ]);
    }

    public function update(Request $request, Lecon $lecon) {
        $data = $request->validate([
            'titre'     => 'sometimes|string',
            'contenu'   => 'sometimes|string',
            'niveau'    => 'sometimes|in:Débutant,Intermédiaire,Avancé',
            'categorie' => 'sometimes|in:Ouverture,Tactique,Finale,Mat,Stratégie',
        ]);

        $lecon->update($data);
        return response()->json($lecon);
    }

    public function destroy(Lecon $lecon) {
        $lecon->delete();
        return response()->json(['message' => 'Leçon supprimée.']);
    }
}
