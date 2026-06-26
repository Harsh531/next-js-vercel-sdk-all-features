import { tool } from "ai";
import { z } from "zod";

export const aiTools = {
    add: tool({
        description: "Add two numbers",
        inputSchema: z.object({
            a: z.number(),
            b: z.number(),
        }),
        execute: async ({ a, b }) => ({
            result: a + b,
        }),
    }),

    currentTime: tool({
        description: "Get current server time",
        inputSchema: z.object({}),
        execute: async () => ({
            result: new Date().toLocaleString(),
        }),
    }),

    multiply: tool({
        description: "Multiply two numbers",

        inputSchema: z.object({
            a: z.number(),
            b: z.number(),
        }),

        execute: async ({ a, b }) => ({
            result: a * b,
        }),
    }),
}