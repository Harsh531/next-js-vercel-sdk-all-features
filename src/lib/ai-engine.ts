import { streamText, generateText, convertToModelMessages, generateObject, generateImage } from "ai";
import { model } from "./ai";
import { prompts } from "./prompts";
import { StudyPlanSchema } from "./schemas/object";
import { aiTools } from "./ai-tools";
import { agentPrompts } from "./agent-prompts";
import { agentResponseSchema } from "./schemas/agent-response";

export const aiEngine = {
  async stream(messages: any[]) {
    return streamText({
      model,
      messages: await convertToModelMessages(messages),
      system: prompts.streaming,
    });
  },

  async generate(prompt: string) {
    const result = await generateText({
      model,
      prompt,
      system: prompts.generate,
    });

    return result.text;
  },

  async generateStudyPlan(topic: string) {
    const result = await generateObject({
      model,
      schema: StudyPlanSchema,
      prompt: `Create a study plan for ${topic}`,
    });

    return result.object;
  },

  async streamTools(messages: any[]) {
    return streamText({
      model,
      messages:
        await convertToModelMessages(
          messages
        ),
      tools: aiTools,
      system: prompts.tools,
    });
  },

  async analyzeImage(
    imageBytes: Uint8Array,
    prompt: string
  ) {
    const result = await generateText({
      model,

      system: prompts.vision,

      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: prompt,
            },
            {
              type: "image",
              image: imageBytes,
            },
          ],
        },
      ],
    });

    return result.text
  },

  async streamAgent(messages: any[]) {
    return streamText({
      model,
      messages: await convertToModelMessages(messages),
      tools: aiTools,
      system: agentPrompts.assistant,
    });
  },

  async structuredAgent(
    prompt: string
  ) {
    return generateObject({
      model,

      schema:
        agentResponseSchema,

      prompt,
    });
  },

  async generateImage(prompt: string) {
    const result = await generateText({
      model,
      system: prompts.image,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    return {
      images: [
        {
          url: "", // placeholder for future real image model
          prompt: result.text,
        },
      ],
    };
  },

  async executeTool(tool: any) {
    switch (tool.name) {
      case "add":
        return tool.input.a + tool.input.b;
      case "multiply":
        return tool.input.a * tool.input.b;
      case "currentTime":
        return new Date().toLocaleString();
      default:
        throw new Error(
          `Unknown tool: ${tool.name}`
        );

    }
  },

  async runAgentStep(messages: any[]) {
    const result = await generateText({
      model,
      messages,
      tools: this.tools, // your tool registry
    });
  
    return {
      text: result.text,
      toolCalls: result.toolCalls ?? [],
    };
  }
};