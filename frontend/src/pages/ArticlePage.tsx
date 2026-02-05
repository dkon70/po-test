import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useGetArticleByIdQuery, useAddCommentMutation } from '../store/apiSlice.ts'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { format } from 'date-fns';
import AppLayout from '../components/AppLayout.tsx';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader.tsx';

export const ArticlePage = () => {
    const { id } = useParams<{ id: string }>();
    const articleId = Number(id);

    const { data: article, isLoading, isError } = useGetArticleByIdQuery(articleId);
    const [addComment] = useAddCommentMutation();

    const [author, setAuthor] = useState('');
    const [content, setContent] = useState('');

    const handleSubmit = async () => {
        if (!author || !content) return;

        try {
            await addComment({ articleId, author_name: author, content }).unwrap();
            setAuthor('');
            setContent('');
        } catch {
            alert("Ошибка добавления комментария")
        }
    };

    if (isLoading) {
        return <Loader />;
    }
    if (isError || !article) {
        return (
            <div className="flex items-center justify-center w-[100vw] h-[100vh]">
                <p>Статья не найдена</p>
            </div>
        );
    }

    return (
        <AppLayout>
            <div>
                <Link to="/">← На главную</Link>
            </div>
            <div className="p-6 max-w-3xl mx-auto">
                <Card>
                    <CardHeader>
                        <CardTitle>{article.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="mb-6">
                        <p>{article.content}</p>
                        <div>
                            <p className="mt-5 text-xs text-gray-500">{format(new Date(article.created_at), 'dd.MM.yyyy HH:mm')}</p>
                        </div>
                    </CardContent>
                </Card>
                <h2 className="text-xl font-semibold mt-8 mb-4">Комментарии</h2>
                <div className="flex flex-col gap-4 mb-6">
                    {article.comments && article.comments.length > 0 ? (
                        article.comments.map((c) => (
                            <Card key={c.id} className="p-4">
                                <CardHeader>
                                    <CardTitle className="text-sm">{c.author_name}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p>{c.content}</p>
                                    <p className="mt-5 text-xs text-gray-500">
                                        {format(new Date(c.created_at), 'dd.MM.yyyy HH:mm')}
                                    </p>
                                </CardContent>
                            </Card>
                        ))
                    ) : (
                        <p>Комментариев пока нет...</p>
                    )}
                </div>

                <h2 className="text-xl font-semibold mb-4">Добавить комментарий</h2>
                <div className="flex flex-col gap-3">
                    <Input
                        placeholder="Имя"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                    />
                    <Textarea
                        placeholder="Комментарий"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={4}
                    />
                    <Button onClick={handleSubmit}>
                        Отправить
                    </Button>
                </div>
            </div>
        </AppLayout>
    );
};
