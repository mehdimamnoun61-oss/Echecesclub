<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('tournois', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->date('date_debut');
            $table->date('date_fin');
            $table->string('lieu')->nullable();
            $table->text('description')->nullable();
            $table->string('statut')->default('À venir'); // À venir, En cours, Terminé
            $table->integer('max_participants')->default(16);
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists('tournois');
    }
};
