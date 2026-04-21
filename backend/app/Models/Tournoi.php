<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tournoi extends Model {
    protected $fillable = ['nom', 'date_debut', 'date_fin', 'lieu', 'description', 'statut', 'max_participants'];

    public function membres() {
        return $this->belongsToMany(Membre::class, 'participations');
    }

    public function matchs() {
        return $this->hasMany(MatchEchecs::class, 'tournoi_id');
    }

    public function getNbParticipantsAttribute(): int {
        return $this->membres()->count();
    }
}
