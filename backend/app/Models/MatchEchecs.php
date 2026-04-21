<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MatchEchecs extends Model {
    protected $table = 'matchs';
    protected $fillable = ['tournoi_id', 'joueur_blanc_id', 'joueur_noir_id', 'resultat', 'ronde', 'date_match'];

    public function tournoi() {
        return $this->belongsTo(Tournoi::class);
    }

    public function joueurBlanc() {
        return $this->belongsTo(Membre::class, 'joueur_blanc_id');
    }

    public function joueurNoir() {
        return $this->belongsTo(Membre::class, 'joueur_noir_id');
    }

    public function appliquerElo(): void {
        $blanc = $this->joueurBlanc;
        $noir  = $this->joueurNoir;

        [$scoreB, $scoreN] = match($this->resultat) {
            '1-0'  => [1.0, 0.0],
            '0-1'  => [0.0, 1.0],
            '½-½'  => [0.5, 0.5],
            default => [0.5, 0.5],
        };

        $newEloB = $blanc->calculerNouveauElo($noir->elo, $scoreB);
        $newEloN = $noir->calculerNouveauElo($blanc->elo, $scoreN);

        $blanc->update(['elo' => $newEloB]);
        $noir->update(['elo' => $newEloN]);
    }
}
