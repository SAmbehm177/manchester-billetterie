<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;



class FootballMatch extends Model
{
    use HasFactory;

    protected $table = 'football_matches';

    protected $fillable = [
        'equipe_domicile',
        'equipe_exterieure',
        'joue_a',
        'stade',
        'competition',
        'matchday',
        'status',
        'prix_nord',
        'prix_sud',
        'prix_est',
        'prix_ouest',
        'capacite_nord',
        'capacite_sud',
        'capacite_est',
        'capacite_ouest',
    ];

    protected function casts(): array
    {
        return [
            'joue_a' => 'datetime',
        ];
    }

    public function tickets(): HasMany
    {
        return $this->hasMany(Ticket::class, 'football_match_id');
    }

    public function getEquipeDomicileLabelAttribute(): string
    {
        return match ($this->equipe_domicile) {
            'manchester_united' => 'Manchester United',
            'manchester_city'   => 'Manchester City',
            default             => $this->equipe_domicile,
        };
    }

    public function placesDisponiblesParZone(): array
    {
        $zones = ['nord', 'sud', 'est', 'ouest'];
        $result = [];

        foreach ($zones as $zone) {
            $capacite = $this->{"capacite_{$zone}"};
            $vendus   = $this->tickets()
                ->where('zone', ucfirst($zone))
                ->where('status', '!=', 'annule')
                ->sum('quantite');

            $result[$zone] = [
                'capacite'    => $capacite,
                'vendus'      => $vendus,
                'disponibles' => max(0, $capacite - $vendus),
                'prix'        => $this->{"prix_{$zone}"},
            ];
        }

        return $result;
    }

    public function scopeAVenir($query)
    {
        return $query->where('joue_a', '>', now())
            ->where('status', 'programme')
            ->orderBy('joue_a');
    }
}
