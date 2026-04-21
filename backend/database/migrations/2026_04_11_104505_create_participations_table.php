<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('participations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('membre_id')->constrained('membres')->onDelete('cascade');
            $table->foreignId('tournoi_id')->constrained('tournois')->onDelete('cascade');
            $table->unique(['membre_id', 'tournoi_id']);
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists('participations');
    }
};
