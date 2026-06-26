import { toolExecutor } from "@/lib/tool-executor";

export async function POST(req: Request) {
    try {
        const { topic } = await req.json();

        const object =
            await toolExecutor.generateObject(topic);

        return Response.json(object);

    } catch (error) {
        console.error("OBJECT ERROR:", error);

        return Response.json(
            {
                error:
                    error instanceof Error
                        ? error.message
                        : String(error),
            },
            {
                status: 500,
            }
        );
    }
}