<?php

namespace App\Http\Requests\Ticket;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class BookTicketRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            'football_match_id' => ['required', 'integer', 'exists:football_matches,id'],
            'zone'              => ['required', Rule::in(['Nord', 'Sud', 'Est', 'Ouest'])],
            'quantite'          => ['required', 'integer', 'min:1', 'max:8'],
        ];
    }

    public function messages(): array
    {
        return [
            'football_match_id.required' => 'Le match est obligatoire.',
            'football_match_id.exists'   => 'Ce match n\'existe pas.',
            'zone.required'              => 'La zone est obligatoire.',
            'zone.in'                    => 'La zone sélectionnée est invalide.',
            'quantite.required'          => 'La quantité est obligatoire.',
            'quantite.min'               => 'Vous devez réserver au moins 1 place.',
            'quantite.max'               => 'Vous ne pouvez pas réserver plus de 8 places à la fois.',
        ];
    }
}
