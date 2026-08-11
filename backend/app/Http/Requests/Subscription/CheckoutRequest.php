<?php

namespace App\Http\Requests\Subscription;

use Illuminate\Foundation\Http\FormRequest;

class CheckoutRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'categorie' => ['required', 'string', 'in:standard,premium,elite'],
            'methode_paiement' => ['required', 'string', 'in:card'],
            'nom_proprietaire' => ['required', 'string', 'max:100'],
            'numero_carte' => ['required', 'string', 'regex:/^[0-9\s]{13,19}$/'],
            'date_expiration' => ['required', 'string', 'regex:/^(0[1-9]|1[0-2])\/[0-9]{2}$/'],
            'cvv' => ['required', 'string', 'digits_between:3,4'],
        ];
    }

    public function messages(): array
    {
        return [
            'categorie.required' => 'Le type d’abonnement est obligatoire.',
            'categorie.in' => 'Le type d’abonnement est invalide.',
            'methode_paiement.required' => 'Le moyen de paiement est obligatoire.',
            'methode_paiement.in' => 'Le moyen de paiement est invalide.',
            'nom_proprietaire.required' => 'Le nom du titulaire est obligatoire.',
            'numero_carte.required' => 'Le numéro de carte est obligatoire.',
            'numero_carte.regex' => 'Le numéro de carte doit contenir entre 13 et 19 chiffres.',
            'date_expiration.required' => 'La date d’expiration est obligatoire.',
            'date_expiration.regex' => 'La date d’expiration doit être au format MM/AA.',
            'cvv.required' => 'Le code de sécurité est obligatoire.',
            'cvv.digits_between' => 'Le code de sécurité doit contenir entre 3 et 4 chiffres.',
        ];
    }
}
