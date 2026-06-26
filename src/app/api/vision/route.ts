
import { toolExecutor } from "@/lib/tool-executor";

export async function POST(req: Request) {
    try {
        const formData = await req.formData();

        const file =
            formData.get("image") as File;

        const prompt =
            (formData.get("prompt") as string)
            || "Describe this image";

        const bytes =
            new Uint8Array(
                await file.arrayBuffer()
            );

        const result =
            await toolExecutor.analyzeImage(
                bytes,
                prompt
            );

        return Response.json({
            result,
        });

    } catch (error) {
        console.error(
            "VISION ERROR:",
            error
        );

        return Response.json(
            {
                error:
                    "Vision analysis failed",
            },
            {
                status: 500,
            }
        );
    }
}