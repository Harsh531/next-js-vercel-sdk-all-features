'use client';

import AIRenderer from '@/components/ai-renderer';
import { Message } from '@/components/message';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import React, { FormEvent, useEffect, useRef, useState } from 'react';

export default function AgentPage() {

  const { messages, setMessages, status, sendMessage, error, stop } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/agents',
    }),
  });
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isLoading =
    status === "submitted" ||
    status === "streaming";

  const handleSubmit:
    React.ComponentProps<"form">["onSubmit"]
    =
    (e) => {
      e.preventDefault();

      if (
        !input.trim() ||
        isLoading
      )
        return;

      const text = input;

      setInput("");

      sendMessage({
        role: "user",
        parts: [{ type: "text", text }]
      });
    };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    })
  }, [messages]);

  const statusLabel = status.toUpperCase();


  return (
    <div className="flex flex-col w-full max-w-3xl mx-auto min-h-screen p-6 justify-between bg-zinc-950 text-zinc-100 font-mono">

      {/* Platform Header */}
      <header className="py-4 border-b border-zinc-800 flex justify-between items-center">
        <div>
          <h1 className="text-sm font-bold text-emerald-400">TOOLS CALLING</h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
            STATUS: {statusLabel}
          </span>
          <span className="text-[9px] text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
            MSGS: {messages.length}
          </span>
        </div>
      </header>

      {/* Reactive Stream Message Feed */}
      <main className="flex-1 overflow-y-auto my-6 space-y-4 pr-2 min-h-0">
        {messages.length === 0 && (
          <div className="text-center text-zinc-600 mt-28 text-[11px] border border-dashed border-zinc-800 p-8 rounded-lg">
            No messages, starting chatting !
          </div>
        )}

        <AIRenderer
          type="chat"
          data={{ messages }}
        />

        {/* <pre className="text-xs">
          {JSON.stringify(messages, null, 2)}
        </pre> */}

        {
          isLoading && (
            <div className="text-[10px] text-emerald-500 animate-pulse">
              ● STREAMING RESPONSE...
            </div>


          )
        }
        {
          error && (
            <div>
              {error.message}
            </div>
          )
        }
      </main>

      {/* Scroll below element */}
      <div ref={messagesEndRef} />

      {/* Form Submission Execution Interface */}
      <form onSubmit={handleSubmit} className="flex gap-2 bg-zinc-900 p-2 rounded border border-zinc-800">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Execute system prompt command query..."
          className="flex-1 bg-transparent p-2 text-xs text-zinc-200 placeholder-zinc-700 focus:outline-none"
        />
        <button
          type="submit"
          disabled={
            isLoading ||
            !input.trim()
          }
          className="bg-emerald-500 hover:bg-emerald-600 disabled:bg-zinc-800 disabled:text-zinc-600 text-slate-950 font-bold px-4 py-2 rounded text-xs transition-all duration-100"
        >
          EXECUTE
        </button>
        {
          isLoading && (

            <button
              type="button"
              onClick={stop}
            >

              STOP

            </button>

          )
        }
        <button
          type="button"
          onClick={() => setMessages([])}
          className="px-4 py-2 text-sm rounded border border-zinc-700"
        >
          CLEAR
        </button>
      </form>
    </div>
  );
}