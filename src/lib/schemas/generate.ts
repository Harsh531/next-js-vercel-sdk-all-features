import z from "zod";

export const GenerateRequestSchema = z.object({
    prompt : z.string().trim().min(1, "Prompt cannot be empty").max(5000, "Prompt too long")
})

export const GenerateResponseSchema = z.object({
    text : z.string()
})

export type GenerateRequest = z.infer<typeof GenerateRequestSchema>
export type GenerateResponse = z.infer<typeof GenerateResponseSchema>