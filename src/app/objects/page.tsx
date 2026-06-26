"use client";

import { useState } from "react";

type StudyPlan = {
  title: string;
  difficulty: string;
  topics: string[];
};

export default function ObjectsPage() {
  const [topic, setTopic] = useState("");
  const [data, setData] =
    useState<StudyPlan | null>(null);

  const handleGenerate = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const res = await fetch(
      "/api/objects",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          topic,
        }),
      }
    );

    if (!res.ok) {
      const error = await res.json();
      console.error(error);
      return;
    }

    const result = await res.json();

    setData(result);
  };

  return (
    <div className="p-6">
      <form
        onSubmit={handleGenerate}
        className="flex gap-2"
      >
        <input
          value={topic}
          onChange={(e) =>
            setTopic(e.target.value)
          }
          className="border p-2"
          placeholder="React, Next.js..."
        />

        <button
          className="px-4 py-2 bg-emerald-500 text-black"
        >
          Generate
        </button>
      </form>

      {data && (
        <div className="mt-6 space-y-2">
          <h2>{data.title}</h2>

          <p>
            Difficulty:
            {" "}
            {data.difficulty}
          </p>

          {data?.topics && (
            <ul>
              {data.topics.map((topic) => (
                <li key={topic}>
                  • {topic}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}