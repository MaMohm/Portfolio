import { z } from 'zod'

const SafeUrlOrPath = z
  .string()
  .trim()
  .max(300)
  .refine(
    (val) =>
      val === '' ||
      val.startsWith('/images/') ||
      val.startsWith('/uploads/') ||
      val.startsWith('https://'),
    { message: 'Must be an empty string, /images/... path, /uploads/... path, or https:// URL' },
  )

export const ProjectInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title_fr: z.string().trim().min(2).max(160),
  title_en: z.string().trim().min(2).max(160),
  title_ar: z.string().trim().min(2).max(160),
  summary_fr: z.string().trim().min(10).max(1200),
  summary_en: z.string().trim().min(10).max(1200),
  summary_ar: z.string().trim().min(10).max(1200),
  category: z.enum(['fullstack', 'infrastructure', 'ecommerce', 'design']),
  status: z.enum(['live', 'active-dev', 'demo']).default('live'),
  period: z.string().trim().max(40).default('2026'),
  stack: z.array(z.string().trim().min(1).max(40)).min(1).max(12),
  image_url: SafeUrlOrPath.default(''),
  live_url: SafeUrlOrPath.default(''),
  github_url: SafeUrlOrPath.default(''),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  display_order: z.number().int().min(0).max(999).default(10),
})

export type ProjectInput = z.infer<typeof ProjectInputSchema>
