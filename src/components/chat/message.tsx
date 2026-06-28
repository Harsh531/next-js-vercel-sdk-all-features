
import { ChatMessage } from "@/types/chat";
import ToolPart from "./tool-part";

import { MarkdownRenderer } from "@/components/markdown";

type Props = {
  role: ChatMessage["role"];
  parts: ChatMessage["parts"];
};

export function Message({ role, parts }: Props) {

  return (
    <div
      className={`p-2 rounded border text-xs max-w-[80%] whitespace-pre-wrap ${role === "user"
        ? "ml-auto bg-zinc-900 border-emerald-800 text-emerald-400"
        : "mr-auto bg-zinc-900 border-zinc-800 text-zinc-200"
        }`}
    >
      <div className="text-[9px] opacity-40 mb-1 uppercase">
        {role === "user" ? "client" : "engine"}
      </div>

      {parts.map((part, i) => {
        if (part.type === "text") {
          return (
            <MarkdownRenderer
              key={i}
              content={part.text}
            />
          )
        }
        if (part.type.startsWith("tool-")) {
          return (
            <ToolPart
              key={i}
              part={part}
            />
          );
        }
        return null;
      })}
    </div>
  );
}