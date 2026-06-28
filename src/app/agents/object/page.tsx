'use client';

import { useState } from 'react';

type AgentResponse = {
    thought: string;
    actions: string[];
    answer: string;
};

export default function AgentObjectPage() {
    const [prompt, setPrompt] = useState('');
    const [result, setResult] = useState<AgentResponse | null>(null);
    const [loading, setLoading] = useState(false);

    const handleGenerate = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (!prompt.trim()) return;

        setLoading(true);
        setResult(null);

        try {
            const res = await fetch(
                '/api/agents/object',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type':
                            'application/json',
                    },
                    body: JSON.stringify({
                        prompt,
                    }),
                }
            );

            const data = await res.json();

            setResult(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }


    };

    return (
        <div className="mx-auto max-w-4xl p-6 text-white">
            <h1 className="mb-6 text-2xl font-bold text-emerald-400">
                Structured Agent
            </h1>

            <form
                onSubmit={handleGenerate}
                className="flex gap-2"
            >
                <input
                    value={prompt}
                    onChange={(e) =>
                        setPrompt(e.target.value)
                    }
                    placeholder="Plan a React learning roadmap..."
                    className="flex-1 rounded border border-zinc-700 bg-zinc-900 p-3"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="rounded bg-emerald-500 px-4 py-2 font-semibold text-black"
                >
                    {loading
                        ? 'Generating...'
                        : 'Generate'}
                </button>
            </form>

            {loading ? (
                <>
                    <p>Generating....</p>
                </>
            ) :
                result ? (
                    <div className="mt-6 rounded border border-zinc-800 bg-zinc-900 p-4">
                        <div className="mb-4">
                            <h2 className="mb-2 font-semibold text-emerald-400">
                                Thought
                            </h2>
                            <p>{result.thought}</p>
                        </div>

                        <div className="mb-4">
                            <h2 className="mb-2 font-semibold text-emerald-400">
                                Actions
                            </h2>

                            <ul className="list-disc pl-5">
                                {result.actions.map(
                                    (action, index) => (
                                        <li key={index}>
                                            {action}
                                        </li>
                                    )
                                )}
                            </ul>
                        </div>

                        <div>
                            <h2 className="mb-2 font-semibold text-emerald-400">
                                Answer
                            </h2>

                            <div className="whitespace-pre-wrap">
                                {result.answer}
                            </div>
                        </div>
                    </div>
                ) : null}
        </div>


    );
}
