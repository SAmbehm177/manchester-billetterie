<?php

namespace App\Http\Requests\Match;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class MatchRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->isAdmin() ?? false;
    }

    public function rules(): array
    {
        return [
            'equipe_domicile'  => ['required', Rule::in(['Manchester United', 'Manchester City'])],
            'equipe_exterieure'=> ['required', 'string', 'max:100'],
            'joue_a'           => ['required', 'date', 'after:now'],
            'stade'            => ['required', 'string', 'max:150'],
            'competition'      => ['sometimes', 'string', 'max:100'],
            'matchday'         => ['nullable', 'integer', 'min:1', 'max:38'],
            'prix_nord'        => ['required', 'integer', 'min:1'],
            'prix_sud'         => ['required', 'integer', 'min:1'],
            'prix_est'         => ['required', 'integer', 'min:1'],
            'prix_ouest'       => ['required', 'integer', 'min:1'],
            'capacite_nord'    => ['required', 'integer', 'min:1'],
            'capacite_sud'     => ['required', 'integer', 'min:1'],
            'capacite_est'     => ['required', 'integer', 'min:1'],
            'capacite_ouest'   => ['required', 'integer', 'min:1'],
        ];
    }

    public function messages(): array
    {
        return [
            'equipe_domicile.required'  => 'L\'équipe à domicile est obligatoire.',
            'equipe_domicile.in'        => 'L\'équipe doit être Manchester United ou Manchester City.',
            'equipe_exterieure.required'=> 'L\'équipe adverse est obligatoire.',
            'joue_a.required'           => 'La date du match est obligatoire.',
            'joue_a.after'              => 'La date du match doit être dans le futur.',
            'stade.required'            => 'Le stade est obligatoire.',
        ];
    }
}
