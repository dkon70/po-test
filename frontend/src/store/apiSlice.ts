import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface Article {
    id: number;
    title: string;
    content: string;
    comments_count: number;
    created_at: string;
    comments?: Comment[]
}

export interface Comment {
    id: number
    author_name: string
    content: string
    created_at: string
}

export const articlesApi = createApi({
    reducerPath: 'articlesApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/api/' }),
    tagTypes: ['Articles', 'Comments'],
    endpoints: (builder) => ({
        getArticles: builder.query<Article[], void>({
            query: () => 'articles',
            providesTags: ['Articles'],
        }),
        getArticleById: builder.query<Article, number>({
            query: (id) => `articles/${id}`,
            providesTags: (_result, _error, id) => [{ type: 'Comments', id }],
        }),
        createArticle: builder.mutation<Article, Partial<Article>>({
            query: (body) => ({
                url: 'articles',
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Articles'],
        }),
        addComment: builder.mutation<Comment, { articleId: number; author_name: string; content: string }>({
            query: ({ articleId, ...body }) => ({
                url: `articles/${articleId}/comments`,
                method: 'POST',
                body,
            }),
            invalidatesTags: (_result, _error, { articleId }) => [{ type: 'Comments', id: articleId }],
        }),
    }),
});

export const {
    useGetArticlesQuery,
    useGetArticleByIdQuery,
    useCreateArticleMutation,
    useAddCommentMutation,
} = articlesApi;
