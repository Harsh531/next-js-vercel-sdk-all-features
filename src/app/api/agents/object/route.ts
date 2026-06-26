import { toolExecutor }
from "@/lib/tool-executor";

export async function POST(
  req: Request
) {
  try {
    const { prompt } =
      await req.json();

    const result =
      await toolExecutor
        .structuredAgent(
          prompt
        );

    return Response.json(
      result.object
    );

  } catch {
    return Response.json(
      {
        error:
          "Agent failed",
      },
      {
        status: 500,
      }
    );
  }
}