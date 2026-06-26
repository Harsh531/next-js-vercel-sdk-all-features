import { toolExecutor } from "@/lib/tool-executor";
import { GenerateRequestSchema, GenerateResponseSchema } from "@/lib/schemas/generate";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { prompt } =
      GenerateRequestSchema.parse(body);

    const text =
      await toolExecutor.generate(prompt);

    const response =
      GenerateResponseSchema.parse({
        text,
      });

    return Response.json(response);
  } catch (error) {
    console.error("GENERATE ERROR:", error);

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