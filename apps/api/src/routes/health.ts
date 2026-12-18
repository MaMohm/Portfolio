import type { FastifyInstance } from 'fastify'

export function healthRoutes(app: FastifyInstance): void {
  app.get('/health', async (_req, reply) => {
    try {
      await app.db.execute('SELECT 1')
      return reply.code(200).send({ status: 'ok', db: 'connected' })
    } catch (err) {
      app.log.error({ err }, 'Health check database ping failed')
      return reply.code(503).send({ status: 'degraded', db: 'unreachable' })
    }
  })
}
