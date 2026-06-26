import { useChat } from "@ai-sdk/react"

export function useChatUI() {
    const chat = useChat();

    return {
        ...chat,
        isLoading:
            chat.status === "streaming" || chat.status === "submitted",
    }
}