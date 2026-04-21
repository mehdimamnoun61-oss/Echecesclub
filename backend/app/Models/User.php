<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable {
    use HasApiTokens, Notifiable;

    protected $fillable = ['name', 'email', 'password', 'role'];
    protected $hidden = ['password', 'remember_token'];
    protected $casts = ['password' => 'hashed'];

    public function membre() {
        return $this->hasOne(Membre::class);
    }

    public function lecons() {
        return $this->hasMany(Lecon::class, 'auteur_id');
    }

    public function isAdmin(): bool {
        return $this->role === 'admin';
    }
}
