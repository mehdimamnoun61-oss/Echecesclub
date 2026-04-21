<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Membre extends Model {
    protected $fillable = ['user_id', 'elo', 'niveau', 'ville'];

    public function user() {
        return $this->belongsTo(User::class);
    }

    public function tournois() {
        return $this->belongsToMany(Tournoi::class, 'participations');
    }

    public function matchsBlanc() {
        return $this->hasMany(MatchEchecs::class, 'joueur_blanc_id');
    }

    public function matchsNoir() {
        return $this->hasMany(MatchEchecs::class, 'joueur_noir_id');
    }

    // Calcul ELO après un match
    public function calculerNouveauElo(int $eloAdversaire, float $score): int {
        $k = $this->elo < 2100 ? 32 : ($this->elo < 2400 ? 24 : 16);
        $expected = 1 / (1 + pow(10, ($eloAdversaire - $this->elo) / 400));
        return (int) round($this->elo + $k * ($score - $expected));
    }
}
