<?php

namespace App\Services;

use App\Models\FootballMatch;
use App\Models\Ticket;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class TicketService
{
    /**
     * Crée une réservation après vérification de la disponibilité.
     *
     * @throws \RuntimeException si les places sont insuffisantes
     */
    public function reserver(User $user, FootballMatch $match, string $zone, int $quantite): Ticket
    {
        return DB::transaction(function () use ($user, $match, $zone, $quantite) {
            $disponibilites = $match->placesDisponiblesParZone();
            $zoneKey        = strtolower($zone);

            if ($disponibilites[$zoneKey]['disponibles'] < $quantite) {
                throw new \RuntimeException(
                    "Il ne reste que {$disponibilites[$zoneKey]['disponibles']} place(s) disponible(s) en Tribune {$zone}."
                );
            }

            return Ticket::create([
                'user_id'           => $user->id,
                'football_match_id' => $match->id,
                'zone'              => $zone,
                'quantite'          => $quantite,
                'prix_unite'        => $disponibilites[$zoneKey]['prix'],
                'status'            => 'confirme',
            ]);
        });
    }

    /**
     * Annule un ticket si le match n'a pas encore commencé.
     *
     * @throws \RuntimeException si l'annulation est impossible
     */
    public function annuler(Ticket $ticket): void
    {
        if ($ticket->status === 'annule') {
            throw new \RuntimeException('Ce ticket est déjà annulé.');
        }

        if ($ticket->footballMatch->joue_a->isPast()) {
            throw new \RuntimeException('Impossible d\'annuler un ticket après le début du match.');
        }

        $ticket->annuler();
    }
}
