import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

async function fetchPosts() {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');

    return await res.json();
}

const QueryExample = () => {
    const [isLoadData, setIsLoadData] = useState(false);

    const {
        data: posts,
        isLoading,
        error,
        refetch,
    } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts,
        enabled: isLoadData,
    });

    return (
        <div className="max-w-5xl mx-auto py-20 gap-2">
            <div className="text-center grid grid-cols-1">
                <h2 className="text-4xl mb-5">1.Intro and setup</h2>
                <p className="text-xl mb-5">
                    This is our first query with tanstack query
                </p>

                <div>
                    {!isLoadData && (
                        <button
                            onClick={() => setIsLoadData(!isLoadData)}
                            className="px-12 py-4 border-2 border-green-400 bg-green-500 text-white text-2xl font-medium rounded-2xl hover:cursor-pointer"
                        >
                            Load Data
                        </button>
                    )}

                    <button
                        onClick={() => refetch()}
                        className="ml-2 px-12 py-4 border-2 border-green-400 bg-green-500 text-white text-2xl font-medium rounded-2xl hover:cursor-pointer"
                    >
                        Refetch
                    </button>
                </div>
            </div>

            {isLoading && <p className="text-center">Loading...</p>}

            {error && <p className="text-center">Something went wrong!</p>}

            {posts &&
                posts.map((post, index) => (
                    <div key={index} className="py-8 text-center">
                        <h3 className="text-2xl mb-2">{post?.title}</h3>
                        <p className="text-sm">{post?.body}</p>
                    </div>
                ))}
        </div>
    );
};

export default QueryExample;
