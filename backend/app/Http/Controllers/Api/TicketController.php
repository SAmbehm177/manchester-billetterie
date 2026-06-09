<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Ticket\BookTicketRequest;
use App\Http\Resources\TicketResource;
use App\Models\FootballMatch;
use App\Models\Ticket;
use App\Services\TicketService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TicketController extends Controller
{
    public function __construct(private readonly TicketService $ticketService)
    {
    }

    public function index(Request $request): JsonResponse
    {
        $tickets = $request->user()
            ->tickets()
            ->with('footballMatch')
            ->latest()
            ->paginate(10);

        return response()->json([
            'data' => TicketResource::collection($tickets->items()),
            'meta' => [
                'current_page' => $tickets->currentPage(),
                'last_page'    => $tickets->lastPage(),
                'total'        => $tickets->total(),
            ],
        ]);
    }

    public function store(BookTicketRequest $request): JsonResponse
    {
        $match = FootballMatch::findOrFail($request->football_match_id);

        if ($match->status !== 'programme') {
            return response()->json([
                'message' => 'Ce match n\'accepte plus de réservations.',
            ], 422);
        }

        try {
            $ticket = $this->ticketService->reserver(
                $request->user(),
                $match,
                $request->zone,
                $request->quantite
            );
        } catch (\RuntimeException $e) {
            return response()->json(['message' => $e->getMessage()], 422);
        }

        return response()->json([
            'message' => 'Réservation confirmée.',
            'data'    => new TicketResource($ticket->load('footballMatch')),
        ], 201);
    }

    public function show(Request $request, Ticket $ticket): JsonResponse
    {
        if ($ticket->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Accès non autorisé.'], 403);
        }

        return response()->json([
            'data' => new TicketResource($ticket->load('footballMatch')),
        ]);
    }

    public function destroy(Request $request, Ticket $ticket): JsonResponse
    {
        if ($ticket->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Accès non autorisé.'], 403);
        }

        try {
            $this->ticketService->annuler($ticket);
        } catch (\RuntimeException $e) {
            return response()->json(['message' => $e->getMessage()], 422);
        }

        return response()->json([
            'message' => 'Ticket annulé avec succès.',
        ]);
    }
}
