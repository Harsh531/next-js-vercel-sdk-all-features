import { toolExecutor } from "@/lib/tool-executor";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    const result =
      await toolExecutor.generateImage(prompt);

    return Response.json(result);
  } catch (error) {
    console.error("IMAGE ERROR:", error);

    return Response.json(
      { error: "Image generation failed" },
      { status: 500 }
    );
  }
}