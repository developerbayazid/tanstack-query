import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

const PostList = () => {
    const { data, isLoading, isFetching, error } = useQuery({
        queryKey: ['posts'],
        queryFn: async () => {
            const res = await fetch(
                'https://jsonplaceholder.typicode.com/posts?_limit=5',
            );
            return await res.json();
        },
        staleTime: 1000 * 60,
        gcTime: 1000 * 60,
        // refetchOnWindowFocus: true,
        // refetchOnReconnect: true,
        // refetchInterval: 1000 * 3,
    });

    return (
        <div>
            {isLoading && <p className="text-center">Loading...</p>}
            {isFetching && <p className="text-center">Data Fetching...</p>}

            {error && <p className="text-center">Something went wrong!</p>}

            {data &&
                data.map((post, index) => (
                    <div key={index} className="py-8 text-center">
                        <h3 className="text-2xl mb-2">{post?.title}</h3>
                        <p className="text-sm">{post?.body}</p>
                    </div>
                ))}
        </div>
    );
};

const CachingExample = () => {
    const [showData, setShowData] = useState(true);
    const queryClient = useQueryClient();

    const invalidateQuery = () => {
        queryClient.invalidateQueries({
            queryKey: ['posts'],
        });
    };

    return (
        <div className="max-w-5xl mx-auto py-20 gap-2">
            <div className="text-center grid grid-cols-1">
                <h2 className="text-4xl mb-5">3.Caching</h2>
                <p className="text-xl mb-5">Caching example</p>

                <div>
                    <button
                        onClick={() => setShowData(!showData)}
                        className="px-12 py-4 border-2 border-green-400 bg-green-500 text-white text-2xl font-medium rounded-2xl hover:cursor-pointer"
                    >
                        {showData ? 'Unmount Data' : 'Mount Data'}
                    </button>
                    <button
                        onClick={invalidateQuery}
                        className="ml-2 px-12 py-4 border-2 border-green-400 bg-green-500 text-white text-2xl font-medium rounded-2xl hover:cursor-pointer"
                    >
                        Invalidate Query
                    </button>
                    {showData && <PostList />}
                </div>
            </div>
        </div>
    );
};

export default CachingExample;
