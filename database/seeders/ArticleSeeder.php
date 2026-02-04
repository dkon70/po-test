<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\Comment;
use Illuminate\Database\Seeder;
use Random\RandomException;

class ArticleSeeder extends Seeder
{
    /**
     * @throws RandomException
     */
    public function run(): void
    {
        Article::factory()
            ->count(5)
            ->create()
            ->each(function ($article) {
                Comment::factory()
                    ->count(random_int(0, 5))
                    ->for($article)
                    ->create();
            });
    }
}
