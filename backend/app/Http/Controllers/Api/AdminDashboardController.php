<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\MatchResource;
use App\Http\Resources\TicketResource;
use App\Services\DashboardService;
use Illuminate\Http\JsonResponse;

class AdminDashboardController extends Controller
{
    public function __construct(private readonly DashboardService $dashboardService)
    {
    }

    public function index(): JsonResponse
    {
        $stats = $this->dashboardService->getStats();

        return response()->json([
            'data' => [
                'total_tickets'    => $stats['total_tickets'],
                'total_revenus'    => $stats['total_revenus'],
                'matchs_a_venir'   => $stats['matchs_a_venir'],
                'total_users'      => $stats['total_users'],
                'derniers_tickets' => TicketResource::collection($stats['derniers_tickets']),
                'prochains_matchs' => MatchResource::collection($stats['prochains_matchs']),
            ],
        ]);
    }
}
