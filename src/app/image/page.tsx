"use client";

import { useState } from "react";

type ImageResult = {
  url: string;
  prompt: string;
};

export default function ImagePage() {
  const [prompt, setPrompt] = useState("");
  const [images, setImages] = useState<ImageResult[]>([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!prompt.trim()) return;

    setLoading(true);
    setImages([]);

    try {
      const res = await fetch("/api/image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();

      setImages(data.images || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl p-6 text-white">
      <h1 className="mb-6 text-2xl font-bold text-emerald-400">
        Image Generation
      </h1>

      <form onSubmit={handleGenerate} className="flex gap-2">
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe image..."
          className="flex-1 rounded border border-zinc-700 bg-zinc-900 p-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="rounded bg-emerald-500 px-4 py-2 text-black"
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </form>

      {/* OUTPUT */}
      <div className="mt-6 space-y-4">
        {images.map((img, i) => (
          <div
            key={i}
            className="rounded border border-zinc-800 bg-zinc-900 p-4"
          >
            <h3 className="text-emerald-400 text-sm mb-2">
              Generated Prompt
            </h3>

            <p className="text-sm text-zinc-300 whitespace-pre-wrap">
              {img.prompt}
            </p>

            {img.url ? (
              <img
                src={img.url}
                className="mt-4 rounded"
              />
            ) : (
              <div className="mt-4 text-xs text-zinc-500">
                (No real image model connected yet)
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}