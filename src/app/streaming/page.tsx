'use client';

import { useChat } from '@ai-sdk/react';
import React, { FormEvent, useEffect, useRef, useState } from 'react';
import { AIRenderer } from '@/components/chat';
import ChatWindow from '@/components/chat/ChatWindow';

export default function StreamingPage() {

  const { messages, setMessages, status, sendMessage, error, stop } = useChat();
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isLoading =
    status === "submitted" ||
    status === "streaming";

  const handleSubmit: React.ComponentProps<"form">["onSubmit"] = (e) => {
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


  return (
    <ChatWindow
      title="Streaming Chat"
      description="Real-time streaming responses using AI SDK"

      status={status}
      messages={messages}
      loading={isLoading}
      error={error}

      input={input}

      onInputChange={setInput}
      onSubmit={handleSubmit}

      onStop={stop}
      onClear={() => setMessages([])}
    />
  );
}