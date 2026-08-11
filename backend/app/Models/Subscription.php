<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;


class Subscription extends Model
{
        use HasFactory;

    protected $fillable = [
        'user_id',
        'categorie',
        'prix',
        'commence_a',
        'fini_a',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'commence_a' => 'date',
            'fini_a'     => 'date',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class);
    }

    public static function prixParCategorie(string $categorie): int
    {
        return match ($categorie) {
            'standard' => 40000,
            'premium'  => 75000,
            'elite'    => 150000,
            default    => throw new \InvalidArgumentException("Catégorie invalide : {$categorie}"),
        };
    }
}
