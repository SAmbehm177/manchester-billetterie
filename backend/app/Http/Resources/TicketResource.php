<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TicketResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->id,
            'reference'   => $this->reference,
            'match'       => new MatchResource($this->whenLoaded('footballMatch')),
            'zone'        => $this->zone,
            'zone_label'  => $this->zone_label,
            'quantite'    => $this->quantite,
            'prix_unite'  => $this->prix_unite,
            'total_prix'  => $this->total_prix,
            'status'      => $this->status,
            'created_at'  => $this->created_at->toDateString(),
        ];
    }
}
