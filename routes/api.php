<?php

use App\Http\Controllers\ArticlesController;

Route::get('/articles', [ArticlesController::class, 'getArticlesList']);
Route::get('/articles/{article}', [ArticlesController::class, 'getArticleById']);
Route::post('/articles', [ArticlesController::class, 'createArticle']);
Route::post('/articles/{article}/comments', [ArticlesController::class, 'addComment']);
