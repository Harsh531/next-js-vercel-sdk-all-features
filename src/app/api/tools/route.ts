import { toolExecutor }
from "@/lib/tool-executor";

export const maxDuration = 30;

export async function POST(
  req: Request
) {
  try {
    const { messages } =
      await req.json();

    const result =
      await toolExecutor
        .streamTools(messages);

    return result
      .toUIMessageStreamResponse();

  } catch (error) {
    console.error(
      "TOOLS ERROR:",
      error
    );

    return Response.json(
      {
        error:
          "Tool call failed",
      },
      {
        status: 500,
      }
    );
  }
}