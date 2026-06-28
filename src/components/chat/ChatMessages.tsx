import { ChatMessage } from "@/types/chat";
import AIRenderer from "./AIRenderer";

type Props = {
    messages: ChatMessage[];
    loading: boolean;
    error?: Error | null;
};


export default function ChatMessages({ messages, loading, error }: Props) {
    return (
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

            {
                loading && (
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
    )
}
