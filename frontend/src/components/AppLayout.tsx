import type { PropsWithChildren } from 'react';
import { Link } from 'react-router-dom';

export default function AppLayout({ children }: PropsWithChildren) {
    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-900 dark:text-white">
            <header className="border-b bg-white dark:bg-zinc-800 dark:border-zinc-700">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link to="/">
                        <h1 className="text-xl font-semibold hover:cursor-pointer">
                            My Blog
                        </h1>
                    </Link>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 py-10">
                {children}
            </main>
        </div>
    );
}
