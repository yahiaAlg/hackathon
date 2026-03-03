<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ContactController;
use App\Models\Question;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('welcome');

Route::get('/Ai', function(){
    $apiKeysString = config('services.google.gemini_api_keys');
    
    if (!$apiKeysString) {
        return response('API keys not configured', 500);
    }

    $apiKeys = explode(',', $apiKeysString);
    $selectedKey = $apiKeys[array_rand($apiKeys)];
    
    return Inertia::render('IdeaAi', [
        'apiKey' => $selectedKey,
        
    ]);
})->name('ai');

// Route::get('/dashboard', function () {
//     return Inertia::render('Dashboard');
// })->middleware(['auth', 'verified'])->name('dashboard');

Route::post('/contact/send', [ContactController::class, 'send'])->name('contact.send');
// Route::get('/challenge', function () {
//     $questions = Question::all();
//     return Inertia::render('Challenge/Questions', [
//         "questions" => $questions
//     ]);
// })->middleware('auth')->name('challenge');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
