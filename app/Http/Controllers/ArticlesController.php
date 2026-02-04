<?php

namespace App\Http\Controllers;

use App\Http\Requests\Articles\CreateArticleRequest;
use App\Http\Requests\Comments\AddCommentRequest;
use App\Models\Article;
use Illuminate\Http\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class ArticlesController extends Controller
{
    public function getArticlesList(): JsonResponse
    {
        $articles = Article::withCount('comments')->get();

        return response()->json($articles);
    }

    public function getArticleById(Article $article): JsonResponse
    {
        $article->load('comments');

        return response()->json($article);
    }

    public function createArticle(CreateArticleRequest $request): JsonResponse
    {
        $data = $request->validated();
        $article = Article::create($data);

        return response()->json($article, Response::HTTP_CREATED);
    }

    public function addComment(AddCommentRequest $request, Article $article): JsonResponse
    {
        $comment = $article->comments()->create($request->validated());

        return response()->json($comment, Response::HTTP_CREATED);
    }
}
