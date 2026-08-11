<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Subscription\CheckoutRequest;
use App\Models\Payment;
use App\Models\Subscription;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;

class SubscriptionPaymentController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $subscriptions = $request->user()
            ->subscriptions()
            ->latest()
            ->get();

        $payments = $request->user()
            ->payments()
            ->latest()
            ->get();

        return response()->json([
            'data' => [
                'subscriptions' => $subscriptions->map(fn (Subscription $subscription) => [
                    'id' => $subscription->id,
                    'categorie' => $subscription->categorie,
                    'prix' => $subscription->prix,
                    'commence_a' => $subscription->commence_a->toDateString(),
                    'fini_a' => $subscription->fini_a->toDateString(),
                    'status' => $subscription->status,
                ]),
                'payments' => $payments->map(fn (Payment $payment) => [
                    'id' => $payment->id,
                    'reference' => $payment->reference,
                    'montant' => $payment->montant,
                    'status' => $payment->status,
                    'methode_paiement' => $payment->methode_paiement,
                    'card_last4' => $payment->card_last4,
                    'created_at' => $payment->created_at?->toIso8601String(),
                ]),
            ],
        ]);
    }

    public function checkout(CheckoutRequest $request): JsonResponse
    {
        $user = $request->user();
        $categorie = $request->categorie;
        $prix = Subscription::prixParCategorie($categorie);
        $cardNumber = preg_replace('/\D/', '', $request->numero_carte);
        $cardLast4 = substr($cardNumber, -4);

        $payment = $user->payments()->create([
            'montant' => $prix,
            'devise' => 'GBP',
            'status' => 'pending',
            'methode_paiement' => 'card',
            'card_last4' => $cardLast4,
        ]);

        if (! $this->isCardDataValid($request->numero_carte, $request->date_expiration, $request->cvv)) {
            $payment->update([
                'status' => 'failed',
                'failure_reason' => 'Informations de carte invalides.',
            ]);

            return response()->json([
                'message' => 'Le paiement n’a pas pu être traité.',
                'error' => 'Informations de carte invalides.',
            ], 402);
        }

        $user->subscriptions()->where('status', 'active')->update(['status' => 'expire']);

        $subscription = $user->subscriptions()->create([
            'categorie' => $categorie,
            'prix' => $prix,
            'commence_a' => Carbon::today()->toDateString(),
            'fini_a' => Carbon::today()->addYear()->toDateString(),
            'status' => 'active',
        ]);

        $payment->update([
            'subscription_id' => $subscription->id,
            'status' => 'succeeded',
            'paid_at' => now(),
        ]);

        return response()->json([
            'message' => 'Abonnement activé avec succès.',
            'data' => [
                'reference' => $payment->reference,
                'subscription' => [
                    'id' => $subscription->id,
                    'categorie' => $subscription->categorie,
                    'prix' => $subscription->prix,
                    'commence_a' => $subscription->commence_a->toDateString(),
                    'fini_a' => $subscription->fini_a->toDateString(),
                ],
            ],
        ], 201);
    }

    private function isCardDataValid(string $cardNumber, string $expiry, string $cvv): bool
    {
        $digits = preg_replace('/\D/', '', $cardNumber);
        if (strlen($digits) < 13 || strlen($digits) > 19) {
            return false;
        }

        if (! preg_match('/^(0[1-9]|1[0-2])\/[0-9]{2}$/', $expiry)) {
            return false;
        }

        [$month, $year] = array_map('intval', explode('/', $expiry));
        $now = Carbon::now();
        $expiryDate = Carbon::createFromDate(2000 + $year, $month, 1)->endOfMonth();

        if ($expiryDate->lt($now)) {
            return false;
        }

        if (! preg_match('/^\d{3,4}$/', $cvv)) {
            return false;
        }

        return $this->passesLuhnCheck($digits);
    }

    private function passesLuhnCheck(string $number): bool
    {
        $sum = 0;
        $shouldDouble = false;

        for ($i = strlen($number) - 1; $i >= 0; $i--) {
            $digit = (int) $number[$i];
            if ($shouldDouble) {
                $digit *= 2;
                if ($digit > 9) {
                    $digit -= 9;
                }
            }

            $sum += $digit;
            $shouldDouble = ! $shouldDouble;
        }

        return $sum % 10 === 0;
    }
}
