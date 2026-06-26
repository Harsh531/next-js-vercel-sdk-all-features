import { aiEngine } from "@/lib/ai-engine";

export async function runAgentLoop(
  messages: any[],
  maxSteps = 5
) {
  let steps = 0;

  let history = [...messages];

  let finalAnswer = "";

  while (steps < maxSteps) {
    steps++;

    // 1. Correct call (NOT streamAgent)
    const result =
      await aiEngine.runAgentStep(history);

    const { text, toolCalls } = result;

    // 2. If tool calls exist → execute them
    if (toolCalls.length > 0) {
      const toolMessages = [];

      for (const tool of toolCalls) {
        const output =
          await aiEngine.executeTool(tool);

        toolMessages.push({
          role: "tool",
          content: output,
          toolName: tool.name,
        });
      }

      // 3. Add assistant + tool results
      history.push({
        role: "assistant",
        content: text,
        toolCalls,
      });

      history.push(...toolMessages);

      continue;
    }

    // 4. No tools → final answer
    finalAnswer = text;
    break;
  }

  return {
    role: "assistant",
    content:
      finalAnswer ||
      "Max steps reached",
  };
}