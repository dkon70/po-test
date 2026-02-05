import { useState } from 'react';
import { Button } from './ui/button.tsx';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogTrigger,
} from './ui/dialog';
import { Input } from './ui/input.tsx';
import { Textarea } from './ui/textarea.tsx';
import { useCreateArticleMutation } from '../store/apiSlice.ts';

export const NewArticleModal = () => {
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const [createArticle] = useCreateArticleMutation();

    const handleSubmit = async () => {
        if (!title || !content) {
            return
        }

        try {
            await createArticle({ title, content }).unwrap();
            setTitle('');
            setContent('');
            setOpen(false);
        } catch {
            alert('Ошибка создания статьи')
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>Новая статья</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg sm:mx-auto p-6 bg-white rounded-lg shadow-lg">
                <DialogHeader>
                    <DialogTitle>Создать новую статью</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-4 mt-4">
                    <Input
                        placeholder="Заголовок"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <Textarea
                        placeholder="Текст статьи"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={6}
                    />
                </div>
                <DialogFooter>
                    <Button onClick={handleSubmit}>
                        Отправить
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
