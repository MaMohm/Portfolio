import { z } from 'zod'

export const SkillInputSchema = z.object({
  name: z.string().trim().min(1).max(80),
  category: z.enum(['frontend', 'backend', 'devops', 'design', 'methodologies']),
  proficiency: z.number().int().min(5).max(100),
  display_order: z.number().int().min(0).max(999).default(10),
  published: z.boolean().default(true),
})

export type SkillInput = z.infer<typeof SkillInputSchema>
