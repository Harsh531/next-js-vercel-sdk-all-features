import { FormEventHandler } from "react";

import PageHeader from "@/components/layout/PageHeader";

import ChatStatus from "./ChatStatus";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";
import { ChatMessage } from "@/types/chat";

type Props = {
  title: string;
  description?: string;

  status: string;
  messages: ChatMessage[];
  loading: boolean;

  error?: Error | null;

  input: string;

  onInputChange: (value: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;

  onStop: () => void;
  onClear: () => void;
};

export default function ChatWindow({
  title,
  description,

  status,
  messages,
  loading,
  error,

  input,

  onInputChange,
  onSubmit,

  onStop,
  onClear,
}: Props) {
  return (
    <div className="flex flex-col h-full">

      {/* Header */}
      <PageHeader
        title={title}
        description={description}
      >
        <ChatStatus
          status={status}
          count={messages.length}
        />
      </PageHeader>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-6">
        <ChatMessages
          messages={messages}
          loading={loading}
          error={error}
        />
      </div>

      {/* Input */}
      <ChatInput
        value={input}
        loading={loading}
        onChange={onInputChange}
        onSubmit={onSubmit}
        onStop={onStop}
        onClear={onClear}
      />
    </div>
  );
}