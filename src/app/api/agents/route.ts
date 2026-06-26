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
        .streamAgent(messages);

    return result
      .toUIMessageStreamResponse();

  } catch (error) {
    console.error(
      "AGENT ERROR:",
      error
    );

    return Response.json(
      {
        error: "Agent failed",
      },
      {
        status: 500,
      }
    );
  }
}