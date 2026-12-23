<?php

use App\Http\Controllers\EventController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ResidentController;
use App\Http\Controllers\CleanerController;
use Illuminate\Support\Facades\Route;

Route::inertia("/", "welcome")->name("home");
Route::inertia("/test", "test")->name("test");

Route::middleware(["auth", "verified"])->group(function () {
    Route::inertia("dashboard", "dashboard")->name("dashboard");

    Route::prefix("admin")->group(function () {
        Route::resource("resident", ResidentController::class);
        Route::resource("cleaner", CleanerController::class);
        Route::resource("event", EventController::class);
        Route::resource("product", ProductController::class)->except(['show']);
    });
});

require __DIR__ . "/settings.php";
