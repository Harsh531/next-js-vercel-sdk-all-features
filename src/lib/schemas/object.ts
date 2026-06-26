import z from "zod";

export const StudyPlanSchema = z.object({
    title : z.string(),
    difficulty : z.string(),
    topics : z.array(z.string())
});

export type StudyPlan = z.infer<typeof StudyPlanSchema>