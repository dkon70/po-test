<?php

use App\Http\Controllers\ArticlesController;

Route::get('/articles', [ArticlesController::class, 'getArticlesList']);
