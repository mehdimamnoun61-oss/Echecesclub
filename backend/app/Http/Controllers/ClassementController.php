<?php

namespace App\Http\Controllers;

use App\Models\Membre;

class ClassementController extends Controller {

    public function index() {
        $membres = Membre::with('user')
            ->orderByDesc('elo')
            ->get()
            ->map(fn($m, $i) => [
                'rang'            => $i + 1,
                'id'              => $m->id,
                'nom'             => $m->user->name,
                'elo'             => $m->elo,
                'niveau'          => $m->niveau,
                'ville'           => $m->ville,
                'dateInscription' => $m->created_at->format('Y-m-d'),
            ]);

        return response()->json($membres);
    }
}
