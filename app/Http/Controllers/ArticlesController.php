<?php

namespace App\Http\Controllers;

use App\Models\Article;
use Illuminate\Http\JsonResponse;

class ArticlesController extends Controller
{
    public function getArticlesList(): JsonResponse
    {
        $articles = Article::all();

        return response()->json($articles);
    }
}
