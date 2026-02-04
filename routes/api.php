<?php

use App\Http\Controllers\ArticlesController;

Route::prefix('articles')->group(function () {
    Route::get('/', [ArticlesController::class, 'getArticlesList']);
    Route::get('/{article}', [ArticlesController::class, 'getArticleById']);
    Route::post('/', [ArticlesController::class, 'createArticle']);
    Route::post('/{article}/comments', [ArticlesController::class, 'addComment']);
});
