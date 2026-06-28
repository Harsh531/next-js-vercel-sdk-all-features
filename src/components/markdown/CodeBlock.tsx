"use client";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import CopyButton from "./CopyButton";

type Props = {
  language: string;
  value: string;
};

const labels: Record<string, string> = {
  ts: "TypeScript",
  tsx: "TypeScript React",
  js: "JavaScript",
  jsx: "React",
  json: "JSON",
  bash: "Bash",
};

export default function CodeBlock({
  language,
  value,
}: Props) {
  return (
    <div className="my-0 rounded-lg overflow-hidden border border-zinc-800">

      <div className="flex justify-between items-center px-4 py-2 bg-zinc-900 border-b border-zinc-800">

        <span className="text-xs uppercase text-zinc-400">
          {labels[language] || "text"}
        </span>

        <CopyButton text={value} />

      </div>

      <SyntaxHighlighter
        language={language}
        style={oneDark}
        customStyle={{
          margin: 0,
          borderRadius: 0,
          background: "#09090b",
        }}
      >
        {value}
      </SyntaxHighlighter>

    </div>
  );
}