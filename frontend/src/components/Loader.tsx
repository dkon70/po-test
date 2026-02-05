import { Spinner } from './ui/spinner.tsx';

const Loader = () => {
    return (
        <div className="flex items-center justify-center h-[100vh] w-[100wv]">
            <Spinner className="size-8" />
        </div>
    )
}

export default Loader;
