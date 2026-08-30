import { z } from "zod";

export const SkillIdSchema = z
  .string()
  .min(1)
  .max(100)
  .regex(/^[a-z0-9-]+$/, "Skill id must be lowercase kebab-case");

export const GetSkillInputSchema = z.object({
  id: SkillIdSchema,
});

export const RecommendSkillsInputSchema = z.object({
  task: z.string().min(3).max(10_000),
  limit: z.number().int().min(1).max(10).default(5),
});

export const SkillMetadataSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  tags: z.array(z.string()),
});

export const SkillDetailSchema = SkillMetadataSchema.extend({
  content: z.string(),
});

export const SkillRecommendationSchema = z.object({
  id: z.string(),
  name: z.string(),
  score: z.number(),
  reason: z.string(),
});
