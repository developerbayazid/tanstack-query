import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

async function createPost(newPost) {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(newPost),
        headers: {
            'Content-type': 'application/json; charset = utf-8',
        },
    });

    return await res.json();
}

const MutationExample = () => {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');

    const {
        mutate,
        data: newPost,
        isError,
        error,
        isPending,
    } = useMutation({ mutationFn: createPost });

    return (
        <div className="max-w-5xl mx-auto py-20 gap-2">
            <div className="text-center grid grid-cols-1">
                <h2 className="text-4xl mb-5">Mutations</h2>
                <p className="text-xl mb-5">
                    Mutations are used to create, update or delete data.
                </p>

                <div className="max-w-xl mx-auto grid grid-cols-1 gap-2">
                    <input
                        type="text"
                        name="title"
                        placeholder="Post title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="px-5 py-3 border border-border rounded-2xl bg-gray-300 font-medium"
                    />

                    <textarea
                        name="body"
                        placeholder="Body text"
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        className="px-5 py-3 border border-border rounded-2xl bg-gray-300 font-medium resize-none"
                    />

                    <button
                        onClick={() => mutate({ title, body, userId: 1 })}
                        className="bg-green-500 text-white font-medium px-6 py-3 rounded-2xl hover:cursor-pointer"
                    >
                        Add Post
                    </button>

                    {isPending && <p>Post creating...</p>}
                    {isError && <p>Something went wrong! {error.message}</p>}

                    {newPost && (
                        <div className="grid grid-cols-1 gap-4 border bg-gray-400 mt-6 p-12 rounded-2xl">
                            <h2 className="text-4xl font-bold">
                                {newPost.title}
                            </h2>
                            <p className="text-sm font-medium">
                                {newPost.body}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MutationExample;
