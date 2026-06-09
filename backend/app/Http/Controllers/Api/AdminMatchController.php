<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Match\MatchRequest;
use App\Http\Resources\MatchResource;
use App\Models\FootballMatch;
use Illuminate\Http\JsonResponse;

class AdminMatchController extends Controller
{
    public function index(): JsonResponse
    {
        $matches = FootballMatch::orderByDesc('joue_a')->paginate(15);

        return response()->json([
            'data' => MatchResource::collection($matches->items()),
            'meta' => [
                'current_page' => $matches->currentPage(),
                'last_page'    => $matches->lastPage(),
                'total'        => $matches->total(),
            ],
        ]);
    }

    public function store(MatchRequest $request): JsonResponse
    {
        $match = FootballMatch::create($request->validated());

        return response()->json([
            'message' => 'Match créé avec succès.',
            'data'    => new MatchResource($match),
        ], 201);
    }

    public function show(FootballMatch $footballMatch): JsonResponse
    {
        return response()->json([
            'data' => new MatchResource($footballMatch),
        ]);
    }

    public function update(MatchRequest $request, FootballMatch $footballMatch): JsonResponse
    {
        $footballMatch->update($request->validated());

        return response()->json([
            'message' => 'Match mis à jour.',
            'data'    => new MatchResource($footballMatch->fresh()),
        ]);
    }

    public function destroy(FootballMatch $footballMatch): JsonResponse
    {
        if ($footballMatch->tickets()->where('status', 'confirme')->exists()) {
            return response()->json([
                'message' => 'Impossible de supprimer un match avec des réservations confirmées.',
            ], 422);
        }

        $footballMatch->delete();

        return response()->json([
            'message' => 'Match supprimé.',
        ]);
    }
}
