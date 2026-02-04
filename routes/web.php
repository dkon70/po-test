<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', static function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('dashboard', static function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');
