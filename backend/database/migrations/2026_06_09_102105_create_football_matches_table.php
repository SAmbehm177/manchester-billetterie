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
        Schema::create('football_matches', function (Blueprint $table) {
            $table->id();
            $table->enum('equipe_domicile', ['Manchester United', 'Manchester City']);
            $table->string('equipe_exterieure');
            $table->dateTime('joue_a');
            $table->string('stade');
            $table->string('competition')->default('Premier League');
            $table->unsignedSmallInteger('matchday')->nullable();
            $table->enum('status', ['programme', 'en_cours', 'fini', 'annule'])->default('programme');


            $table->unsignedSmallInteger('prix_nord')->default(75);
            $table->unsignedSmallInteger('prix_sud')->default(65);
            $table->unsignedSmallInteger('prix_est')->default(85);
            $table->unsignedSmallInteger('prix_ouest')->default(110);

            $table->unsignedSmallInteger('capacite_nord')->default(1000);
            $table->unsignedSmallInteger('capacite_sud')->default(1000);
            $table->unsignedSmallInteger('capacite_est')->default(800);
            $table->unsignedSmallInteger('capacite_ouest')->default(600);

            $table->timestamps();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('football_matches');
    }
};
