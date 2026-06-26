import { convertToModelMessages, streamText, generateText } from "ai";
import { prompts } from "./prompts";
import { model } from "@/lib/ai"

export async function streamChat(messages: any[]) {
    return streamText({
        model,
        messages: await convertToModelMessages(messages),
        system: prompts.streaming
    })
}

export async function generateChat(prompt: string) {
    return generateText({
        model,
        prompt,
        system: prompts.generate,
    });
}