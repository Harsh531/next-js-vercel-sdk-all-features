import z from "zod";

export const ChatResponseSchema = z.object({
    type: z.literal("chat"),
    messages: z.array(z.any()),
});

export const GenerateResponseSchema = z.object({
    type: z.literal("generate"),
    text: z.string(),
});

export const ImageResponseSchema = z.object({
    type: z.literal("image"),
    images: z.array(z.string()),
});

export const VisionResponseSchema = z.object({
    type: z.literal("vision"),
    result: z.string(),
});

export const AIResponseSchema = z.union([
    ChatResponseSchema,
    GenerateResponseSchema,
    ImageResponseSchema,
    VisionResponseSchema,
  ]);