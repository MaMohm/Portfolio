import { z } from 'zod'

export const AdminLoginSchema = z.object({
  password: z.string().min(1).max(200),
  totp: z.string().length(6).regex(/^\d{6}$/),
})

export type AdminLoginInput = z.infer<typeof AdminLoginSchema>
