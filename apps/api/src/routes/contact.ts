import type { FastifyInstance } from 'fastify'
import { verifySolution } from 'altcha-lib'
import { ContactSchema } from '@portfolio/shared'
import type { SmtpConfig } from '../plugins/smtp.js'
import { requiredEnv } from '../utils/env.js'
import { consumeSolution } from '../utils/altchaReplay.js'

function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

export function contactRoutes(app: FastifyInstance, smtp: SmtpConfig): void {
  const hmacKey = requiredEnv('ALTCHA_HMAC_KEY')

  app.post('/contact', {
    config: {
      rateLimit: { max: 5, timeWindow: '15 minutes' },
    },
  }, async (req, reply) => {
    const parsed = ContactSchema.safeParse(req.body)
    if (!parsed.success) {
      return reply.code(400).send({
        statusCode: 400,
        error: 'Bad Request',
        message: 'Validation failed',
        issues: parsed.error.issues,
      })
    }

    const { name, email, company, message, challenge } = parsed.data

    const valid = await verifySolution(challenge, hmacKey)
    if (!valid || !consumeSolution(challenge)) {
      return reply.code(400).send({
        statusCode: 400,
        error: 'Bad Request',
        message: 'Invalid or expired challenge solution',
      })
    }

    const safeName = stripHeaderNewlines(name)
    const safeEmail = stripHeaderNewlines(email)
    const safeCompany = stripHeaderNewlines(company)

    // Persist to MySQL before returning 202 so messages are never silently lost
    await app.db.execute(
      'INSERT INTO contact_messages (name, email, company, message, status) VALUES (?, ?, ?, ?, ?)',
      [safeName, safeEmail, safeCompany, message, 'unread'],
    )

    if (smtp.transport) {
      const companyLine = safeCompany ? `\nOrganisation : ${safeCompany}` : ''
      smtp.transport
        .sendMail({
          from: `"marwandev.com Contact" <${smtp.from}>`,
          to: smtp.to,
          replyTo: safeEmail,
          subject: `[marwandev.com] Message de ${safeName}`,
          text: `Nom : ${safeName}\nEmail : ${safeEmail}${companyLine}\n\n${message}`,
        })
        .catch((err: unknown) => {
          app.log.error({ err }, 'SMTP delivery failed after DB persistence')
        })
    }

    return reply.code(202).send({ status: 'accepted' })
  })
}
