<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;




class Ticket extends Model
{

    use HasFactory;

    protected $fillable = [
        'user_id',
        'football_match_id',
        'zone',
        'quantite',
        'prix_unite',
        'total_prix',
        'status',
        'reference',
    ];

    protected static function booted(): void
    {
        static::creating(function (Ticket $ticket) {
            $ticket->reference  = strtoupper('MCR-' . Str::random(8));
            $ticket->total_prix = $ticket->prix_unite * $ticket->quantite;
        });
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function footballMatch(): BelongsTo
    {
        return $this->belongsTo(FootballMatch::class, 'football_match_id');
    }

    public function getZoneLabelAttribute(): string
    {
        return match ($this->zone) {
            'Nord'  => 'Tribune Nord',
            'Sud'   => 'Tribune Sud',
            'Est'   => 'Tribune Est',
            'Ouest' => 'Tribune Ouest',
            default => $this->zone,
        };
    }

    public function annuler(): void
    {
        $this->update(['status' => 'annule']);
    }
}
