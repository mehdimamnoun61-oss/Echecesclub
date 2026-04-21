<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lecon extends Model {
    protected $fillable = ['titre', 'contenu', 'niveau', 'categorie', 'auteur_id'];

    public function auteur() {
        return $this->belongsTo(User::class, 'auteur_id');
    }
}
