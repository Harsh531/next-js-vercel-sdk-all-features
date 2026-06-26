"use client";

import AIRenderer from "@/components/ai-renderer";
import { GenerateResponse } from "@/lib/schemas/generate";
import { useState } from "react";

export default function GeneratePage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!input.trim()) return;

    setLoading(true);
    setOutput("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: input }),
      });

      const data: GenerateResponse = await res.json();
      setOutput(data.text);
    } catch (err) {
      setOutput("Error generating response");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 text-white">
      <form onSubmit={handleGenerate} className="flex gap-2">
        <input
          className="flex-1 p-2 bg-zinc-900 border border-zinc-800"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
        />

        <button className="px-4 bg-emerald-500 text-black">
          Generate
        </button>
      </form>

      <div className="mt-6 text-sm whitespace-pre-wrap">
        {loading ? "Generating..." : (
          <AIRenderer
            type="generate"
            data={{ text: output }}
          />
        )}
      </div>
    </div>
  );
}