import { z } from 'zod'

export const ContactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(120).optional().default(''),
  message: z.string().trim().min(10).max(2000),
  challenge: z.string().min(1),
  consent: z.literal(true),
})

export const MessageStatusSchema = z.object({
  status: z.enum(['unread', 'read', 'archived']),
})

export type ContactInput = z.infer<typeof ContactSchema>
export type MessageStatusInput = z.infer<typeof MessageStatusSchema>
