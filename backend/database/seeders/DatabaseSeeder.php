<?php

namespace Database\Seeders;

use App\Models\FootballMatch;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name'     => 'Admin',
            'prenom'   => 'Manchester',
            'email'    => 'admin@billetterie.com',
            'password' => Hash::make('password'),
            'role'     => 'admin',
        ]);

        User::create([
            'name'     => 'Utilisateur',
            'prenom'   => 'Test',
            'email'    => 'user@billetterie.com',
            'password' => Hash::make('password'),
            'role'     => 'user',
        ]);

        $matchs = [
            [
                'equipe_domicile'   => 'Manchester United',
                'equipe_exterieure' => 'Liverpool',
                'joue_a'            => now()->addDays(15)->setTime(20, 0),
                'stade'             => 'Old Trafford',
                'matchday'          => 28,
                'prix_nord'         => 85,
                'prix_sud'          => 75,
                'prix_est'          => 90,
                'prix_ouest'        => 120,
                'capacite_nord'     => 1000,
                'capacite_sud'      => 1000,
                'capacite_est'      => 800,
                'capacite_ouest'    => 600,
            ],
            [
                'equipe_domicile'   => 'Manchester City',
                'equipe_exterieure' => 'Arsenal',
                'joue_a'            => now()->addDays(22)->setTime(17, 30),
                'stade'             => 'Etihad Stadium',
                'matchday'          => 29,
                'prix_nord'         => 80,
                'prix_sud'          => 70,
                'prix_est'          => 85,
                'prix_ouest'        => 110,
                'capacite_nord'     => 1000,
                'capacite_sud'      => 1000,
                'capacite_est'      => 800,
                'capacite_ouest'    => 600,
            ],
            [
                'equipe_domicile'   => 'Manchester United',
                'equipe_exterieure' => 'Chelsea',
                'joue_a'            => now()->addDays(36)->setTime(15, 0),
                'stade'             => 'Old Trafford',
                'matchday'          => 30,
                'prix_nord'         => 75,
                'prix_sud'          => 65,
                'prix_est'          => 85,
                'prix_ouest'        => 100,
                'capacite_nord'     => 1000,
                'capacite_sud'      => 1000,
                'capacite_est'      => 800,
                'capacite_ouest'    => 600,
            ],
            [
                'equipe_domicile'   => 'Manchester City',
                'equipe_exterieure' => 'Aston Villa',
                'joue_a'            => now()->addDays(50)->setTime(16, 0),
                'stade'             => 'Etihad Stadium',
                'matchday'          => 31,
                'prix_nord'         => 75,
                'prix_sud'          => 65,
                'prix_est'          => 80,
                'prix_ouest'        => 105,
                'capacite_nord'     => 1000,
                'capacite_sud'      => 1000,
                'capacite_est'      => 800,
                'capacite_ouest'    => 600,
            ],
        ];

        foreach ($matchs as $matchData) {
            FootballMatch::create($matchData);
        }
    }
}
