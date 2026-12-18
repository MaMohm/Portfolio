import { z } from 'zod'

const SafeImagePath = z
  .string()
  .trim()
  .max(300)
  .refine(
    (val) =>
      val === '' ||
      val.startsWith('/images/') ||
      val.startsWith('/uploads/'),
    { message: 'Certificate image must be a local /images/ or /uploads/ asset' },
  )

export const CertificateInputSchema = z.object({
  title: z.string().trim().min(2).max(180),
  issuer: z.string().trim().min(2).max(120),
  category: z.enum(['web', 'cloud', 'design', 'maintenance']),
  date_obtained: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  skills: z.array(z.string().trim().min(1).max(40)).min(1).max(8),
  image_url: SafeImagePath.default(''),
  published: z.boolean().default(true),
  display_order: z.number().int().min(0).max(999).default(10),
})

export type CertificateInput = z.infer<typeof CertificateInputSchema>
