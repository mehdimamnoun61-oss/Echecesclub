<?php

namespace App\Http\Controllers;

use App\Models\Membre;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class MembreController extends Controller {

    public function index(Request $request) {
        $query = Membre::with('user')
            ->orderByDesc('elo');

        if ($request->search) {
            $query->whereHas('user', fn($q) => $q->where('name', 'like', "%{$request->search}%"));
        }
        if ($request->niveau) {
            $query->where('niveau', $request->niveau);
        }

        return response()->json($query->get()->map(fn($m) => [
            'id'               => $m->id,
            'nom'              => $m->user->name,
            'email'            => $m->user->email,
            'elo'              => $m->elo,
            'niveau'           => $m->niveau,
            'ville'            => $m->ville,
            'dateInscription'  => $m->created_at->format('Y-m-d'),
        ]));
    }

    public function store(Request $request) {
        $data = $request->validate([
            'nom'     => 'required|string',
            'email'   => 'required|email|unique:users,email',
            'ville'   => 'nullable|string',
            'niveau'  => 'required|in:Débutant,Intermédiaire,Avancé,Expert',
            'elo'     => 'integer|min:0',
            'password'=> 'required|string|min:6',
        ]);

        $user = User::create([
            'name'     => $data['nom'],
            'email'    => $data['email'],
            'password' => Hash::make($data['password']),
            'role'     => 'joueur',
        ]);

        $membre = Membre::create([
            'user_id' => $user->id,
            'elo'     => $data['elo'] ?? 1200,
            'niveau'  => $data['niveau'],
            'ville'   => $data['ville'] ?? null,
        ]);

        return response()->json(['id' => $membre->id, 'nom' => $user->name, 'elo' => $membre->elo], 201);
    }

    public function show(Membre $membre) {
        return response()->json([
            'id'    => $membre->id,
            'nom'   => $membre->user->name,
            'email' => $membre->user->email,
            'elo'   => $membre->elo,
            'niveau'=> $membre->niveau,
            'ville' => $membre->ville,
        ]);
    }

    public function update(Request $request, Membre $membre) {
        $data = $request->validate([
            'nom'    => 'sometimes|string',
            'ville'  => 'nullable|string',
            'niveau' => 'sometimes|in:Débutant,Intermédiaire,Avancé,Expert',
            'elo'    => 'sometimes|integer|min:0',
        ]);

        if (isset($data['nom'])) {
            $membre->user->update(['name' => $data['nom']]);
        }
        $membre->update(array_filter([
            'ville'  => $data['ville'] ?? null,
            'niveau' => $data['niveau'] ?? null,
            'elo'    => $data['elo'] ?? null,
        ], fn($v) => $v !== null));

        return response()->json(['message' => 'Membre mis à jour.']);
    }

    public function destroy(Membre $membre) {
        $membre->user->delete(); // cascade supprime le membre aussi
        return response()->json(['message' => 'Membre supprimé.']);
    }
}
