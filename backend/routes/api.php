<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ClassementController;
use App\Http\Controllers\LeconController;
use App\Http\Controllers\MatchController;
use App\Http\Controllers\MembreController;
use App\Http\Controllers\TournoiController;
use Illuminate\Support\Facades\Route;

// ─── Auth (public) ───────────────────────────────────────────────────────────
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);

// ─── Public ──────────────────────────────────────────────────────────────────
Route::get('/classement',        [ClassementController::class, 'index']);
Route::get('/tournois',          [TournoiController::class, 'index']);
Route::get('/tournois/{tournoi}',[TournoiController::class, 'show']);
Route::get('/tournois/{tournoi}/matchs', [MatchController::class, 'index']);
Route::get('/lecons',            [LeconController::class, 'index']);
Route::get('/lecons/{lecon}',    [LeconController::class, 'show']);

// ─── Authentifié ─────────────────────────────────────────────────────────────
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me',      [AuthController::class, 'me']);
    Route::post('/change-password', [AuthController::class, 'changePassword']);

    // Membres — protégés
    Route::get('/membres',           [MembreController::class, 'index']);
    Route::get('/membres/{membre}',  [MembreController::class, 'show']);

    // Participer à un tournoi (joueur)
    Route::post('/tournois/{tournoi}/participer', [TournoiController::class, 'participer']);

    // ─── Admin uniquement ─────────────────────────────────────────────────
    Route::middleware('admin')->group(function () {
        // Membres
        Route::post('/membres',           [MembreController::class, 'store']);
        Route::put('/membres/{membre}',   [MembreController::class, 'update']);
        Route::delete('/membres/{membre}',[MembreController::class, 'destroy']);

        // Tournois
        Route::post('/tournois',           [TournoiController::class, 'store']);
        Route::put('/tournois/{tournoi}',  [TournoiController::class, 'update']);
        Route::delete('/tournois/{tournoi}',[TournoiController::class, 'destroy']);

        // Matchs
        Route::post('/tournois/{tournoi}/matchs',              [MatchController::class, 'store']);
        Route::put('/tournois/{tournoi}/matchs/{match}',       [MatchController::class, 'update']);
        Route::delete('/tournois/{tournoi}/matchs/{match}',    [MatchController::class, 'destroy']);

        // Leçons
        Route::post('/lecons',           [LeconController::class, 'store']);
        Route::put('/lecons/{lecon}',    [LeconController::class, 'update']);
        Route::delete('/lecons/{lecon}', [LeconController::class, 'destroy']);
    });
});
