<?php

namespace App\Services;

use App\Models\FootballMatch;
use App\Models\Ticket;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class DashboardService
{
    public function getStats(): array
    {
        $totalTickets = Ticket::where('status', '!=', 'annule')->sum('quantite');
        $totalRevenus = Ticket::where('status', '!=', 'annule')->sum('total_prix');
        $matchsAVenir = FootballMatch::aVenir()->count();
        $totalUsers   = User::where('role', 'user')->count();

        $derniersTickets = Ticket::with(['user', 'footballMatch'])
            ->where('status', '!=', 'annule')
            ->latest()
            ->take(5)
            ->get();

        $prochainsMatchs = FootballMatch::aVenir()
            ->withCount(['tickets as places_vendues' => function ($q) {
                $q->where('status', '!=', 'annule')
                  ->select(DB::raw('sum(quantite)'));
            }])
            ->take(5)
            ->get();

        return [
            'total_tickets'    => $totalTickets,
            'total_revenus'    => $totalRevenus,
            'matchs_a_venir'   => $matchsAVenir,
            'total_users'      => $totalUsers,
            'derniers_tickets' => $derniersTickets,
            'prochains_matchs' => $prochainsMatchs,
        ];
    }
}
