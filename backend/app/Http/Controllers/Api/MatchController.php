<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\MatchResource;
use App\Models\FootballMatch;
use Illuminate\Http\JsonResponse;

class MatchController extends Controller
{
    public function index(): JsonResponse
    {
        $matches = FootballMatch::aVenir()->paginate(12);

        return response()->json([
            'data' => MatchResource::collection($matches->items()),
            'meta' => [
                'current_page' => $matches->currentPage(),
                'last_page'    => $matches->lastPage(),
                'total'        => $matches->total(),
            ],
        ]);
    }

    public function show(FootballMatch $footballMatch): JsonResponse
    {
        return response()->json([
            'data' => new MatchResource($footballMatch),
        ]);
    }
}
