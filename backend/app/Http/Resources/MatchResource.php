<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MatchResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'                      => $this->id,
            'equipe_domicile'         => $this->equipe_domicile,
            'equipe_domicile_label'   => $this->equipe_domicile_label,
            'equipe_exterieure'       => $this->equipe_exterieure,
            'joue_a'                  => $this->joue_a->toIso8601String(),
            'stade'                   => $this->stade,
            'competition'             => $this->competition,
            'matchday'                => $this->matchday,
            'status'                  => $this->status,
            'disponibilites'          => $this->placesDisponiblesParZone(),
        ];
    }
}
