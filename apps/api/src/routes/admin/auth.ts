import type { FastifyInstance } from 'fastify'
import bcrypt from 'bcryptjs'
import { authenticator } from 'otplib'
import { AdminLoginSchema } from '@portfolio/shared'
import { COOKIE_NAME } from '../../plugins/session.js'
import { requireAdmin } from '../../middleware/requireAdmin.js'
import { requiredEnv } from '../../utils/env.js'

const MIN_AUTH_MS = 300

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function adminAuthRoutes(app: FastifyInstance): void {
  const isProd = process.env['NODE_ENV'] === 'production'
  const passwordHash = requiredEnv('ADMIN_PASSWORD_HASH')
  const totpSecret = requiredEnv('ADMIN_TOTP_SECRET')

  authenticator.options = { window: 1 }

  app.post('/admin/login', {
    config: {
      rateLimit: { max: 5, timeWindow: '15 minutes' },
    },
  }, async (req, reply) => {
    const start = Date.now()
    const parsed = AdminLoginSchema.safeParse(req.body)

    if (!parsed.success) {
      await sleep(Math.max(0, MIN_AUTH_MS - (Date.now() - start)))
      return reply.code(400).send({
        statusCode: 400,
        error: 'Bad Request',
        message: 'Validation failed',
      })
    }

    const { password, totp } = parsed.data
    const [passwordOk, totpOk] = await Promise.all([
      bcrypt.compare(password, passwordHash),
      Promise.resolve(authenticator.check(totp, totpSecret)),
    ])

    await sleep(Math.max(0, MIN_AUTH_MS - (Date.now() - start)))

    if (!passwordOk || !totpOk) {
      return reply.code(401).send({ statusCode: 401, error: 'Invalid credentials' })
    }

    const cookieValue = await app.createSession()
    reply.setCookie(COOKIE_NAME, cookieValue, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'strict',
      path: '/',
    })
    return reply.code(200).send({ ok: true })
  })

  app.post('/admin/logout', {
    preHandler: requireAdmin,
  }, async (req, reply) => {
    const raw = req.cookies[COOKIE_NAME]
    if (raw) await app.destroySession(raw)
    reply.clearCookie(COOKIE_NAME, { path: '/' })
    return reply.code(200).send({ ok: true })
  })

  app.get('/admin/me', {
    preHandler: requireAdmin,
  }, async (_req, reply) => {
    return reply.code(200).send({ authenticated: true })
  })
}
