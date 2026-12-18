import type { FastifyInstance } from 'fastify'
import { createChallenge } from 'altcha-lib'
import { requiredEnv } from '../utils/env.js'
import { CHALLENGE_TTL_MS } from '../utils/altchaReplay.js'

export function challengeRoutes(app: FastifyInstance): void {
  const hmacKey = requiredEnv('ALTCHA_HMAC_KEY')

  app.get('/challenge', {
    config: {
      rateLimit: { max: 20, timeWindow: '15 minutes' },
    },
  }, async (_req, reply) => {
    const challenge = await createChallenge({
      hmacKey,
      maxNumber: 100_000,
      expires: new Date(Date.now() + CHALLENGE_TTL_MS),
    })
    return reply.send(challenge)
  })
}
