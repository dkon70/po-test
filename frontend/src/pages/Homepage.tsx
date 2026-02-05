import { useGetArticlesQuery } from '../store/apiSlice.ts';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/card.tsx';
import { format } from 'date-fns';
import AppLayout from '../components/AppLayout.tsx';
import { MessageCircle } from 'lucide-react';
import { NewArticleModal } from '../components/NewArticleModal.tsx';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader.tsx';

export const HomePage = () => {
    const { data: articles, isLoading, isError } = useGetArticlesQuery();

    if (isLoading) {
        return <Loader />;
    }
    if (isError) {
        return (
            <div className="flex items-center justify-center h-[100vh] w-[100wv]">
                <p>Ошибка при загрузке статей</p>
            </div>
        )
    }

    return (
        <AppLayout>
            <div className="flex w-full justify-end pb-10">
                <NewArticleModal />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 hover:cursor-pointer">
                {articles?.map((article) => (
                    <Link key={article.id} to={`/articles/${article.id}`}>
                        <Card>
                            <CardHeader>
                                <CardTitle>{article.title}</CardTitle>
                            </CardHeader>
                            <CardContent>{article.content.slice(0, 150)}...</CardContent>
                            <CardFooter className="flex justify-between items-center">
                                <div className="flex justify-center items-center gap-2">
                                    <MessageCircle size={18} />
                                    <span>{article.comments_count}</span>
                                </div>
                                <span>{format(new Date(article.created_at), 'dd.MM.yyyy')}</span>
                            </CardFooter>
                        </Card>
                    </Link>
                ))}
            </div>
        </AppLayout>
    );
};
