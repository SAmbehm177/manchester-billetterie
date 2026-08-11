<?php

use App\Http\Controllers\Api\AdminDashboardController;
use App\Http\Controllers\Api\AdminMatchController;
use App\Http\Controllers\Api\AdminReservationsController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\MatchController;
use App\Http\Controllers\Api\SubscriptionPaymentController;
use App\Http\Controllers\Api\TicketController;
use App\Http\Middleware\IsAdmin;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Routes publiques
|--------------------------------------------------------------------------
*/

Route::prefix('auth')->group(function () {
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login',    [AuthController::class, 'login']);
});

Route::get('matchs',              [MatchController::class, 'index']);
Route::get('matchs/{footballMatch}', [MatchController::class, 'show']);

/*
|--------------------------------------------------------------------------
| Routes authentifiées
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->group(function () {
    Route::post('auth/logout', [AuthController::class, 'logout']);
    Route::get('auth/me',      [AuthController::class, 'me']);

    Route::apiResource('tickets', TicketController::class)
        ->only(['index', 'store', 'show', 'destroy']);

    Route::get('subscriptions', [SubscriptionPaymentController::class, 'index']);
    Route::post('subscriptions/checkout', [SubscriptionPaymentController::class, 'checkout']);
});

/*
|--------------------------------------------------------------------------
| Routes admin
|--------------------------------------------------------------------------
*/

Route::middleware(['auth:sanctum', IsAdmin::class])
    ->prefix('admin')
    ->group(function () {
        Route::get('dashboard', [AdminDashboardController::class, 'index']);
        Route::get('reservations', [AdminReservationsController::class, 'index']); // ajouter
        Route::apiResource('matchs', AdminMatchController::class)
            ->parameters(['matchs' => 'footballMatch']);
    });
