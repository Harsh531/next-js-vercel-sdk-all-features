import { toolExecutor } from "@/lib/tool-executor";

export const maxDuration = 30;

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        const result = await toolExecutor.streaming(messages);
    
        return result.toUIMessageStreamResponse();
    } catch (error) {
        console.error("STREAM ERROR:", error);

        return Response.json(
            { error: "Streaming failed" },
            { status: 500 }
        );
    }
}