<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('tickets', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('football_match_id')->constrained('football_matches')->cascadeOnDelete();
            $table->enum('zone', ['Nord', 'Sud', 'Est', 'Ouest']);
            $table->unsignedTinyInteger('quantite');
            $table->unsignedSmallInteger('prix_unite');
            $table->unsignedInteger('total_prix');
            $table->enum('status', ['en_attente', 'confirme', 'annule'])->default('confirme');
            $table->string('reference')->unique();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tickets');
    }
};
