import { z } from "zod";

export const agentResponseSchema = z.object({
    thought: z.string(),

    actions: z.array(
        z.string()
    ),

    answer: z.string(),
});

export type AgentResponse =
    z.infer<
        typeof agentResponseSchema
    >;