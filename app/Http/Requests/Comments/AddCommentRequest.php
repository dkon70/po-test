<?php

namespace App\Http\Requests\Comments;

use Illuminate\Foundation\Http\FormRequest;

class AddCommentRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'author_name' => ['string', 'required'],
            'content' => ['string', 'required'],
        ];
    }
}
