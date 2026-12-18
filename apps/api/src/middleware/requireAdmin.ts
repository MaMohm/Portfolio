import type { FastifyRequest, FastifyReply } from 'fastify'
import { COOKIE_NAME } from '../plugins/session.js'

export async function requireAdmin(
  req: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const raw = req.cookies[COOKIE_NAME]
  const valid = raw ? await req.server.validateSession(raw) : false
  if (!valid) {
    reply.clearCookie(COOKIE_NAME, { path: '/' })
    return reply.code(401).send({ statusCode: 401, error: 'Unauthorized' })
  }
}
