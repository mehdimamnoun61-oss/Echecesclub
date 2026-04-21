<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('matchs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tournoi_id')->constrained('tournois')->onDelete('cascade');
            $table->foreignId('joueur_blanc_id')->constrained('membres')->onDelete('cascade');
            $table->foreignId('joueur_noir_id')->constrained('membres')->onDelete('cascade');
            $table->string('resultat')->nullable(); // 1-0, 0-1, ½-½
            $table->integer('ronde')->default(1);
            $table->date('date_match');
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists('matchs');
    }
};
