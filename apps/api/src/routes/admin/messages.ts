import type { FastifyInstance } from 'fastify'
import type { ResultSetHeader, RowDataPacket } from 'mysql2'
import { z } from 'zod'
import { MessageStatusSchema } from '@portfolio/shared'
import { requireAdmin } from '../../middleware/requireAdmin.js'

const PageSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
  status: z.enum(['all', 'unread', 'read', 'archived']).default('all'),
})

const IdSchema = z.object({
  id: z.string().regex(/^\d+$/).transform(Number),
})

export function adminMessageRoutes(app: FastifyInstance): void {
  app.get('/admin/messages', {
    preHandler: requireAdmin,
  }, async (req, reply) => {
    const parsed = PageSchema.safeParse(req.query)
    if (!parsed.success) {
      return reply.code(400).send({ statusCode: 400, error: 'Bad Request' })
    }
    const { page, limit, status } = parsed.data
    const offset = (page - 1) * limit

    const whereClause = status === 'all' ? '' : 'WHERE status = ?'
    const params = status === 'all' ? [String(limit), String(offset)] : [status, String(limit), String(offset)]
    const countParams = status === 'all' ? [] : [status]

    const [[rows], [countRows]] = await Promise.all([
      app.db.execute<RowDataPacket[]>(
        `SELECT id, name, email, company, message, status, created_at
         FROM contact_messages
         ${whereClause}
         ORDER BY created_at DESC
         LIMIT ? OFFSET ?`,
        params,
      ),
      app.db.execute<RowDataPacket[]>(
        `SELECT COUNT(*) AS total FROM contact_messages ${whereClause}`,
        countParams,
      ),
    ])

    const total = Number(countRows[0]?.['total'] ?? 0)
    return reply.send({ data: rows, total, page, limit })
  })

  app.patch('/admin/messages/:id', {
    preHandler: requireAdmin,
  }, async (req, reply) => {
    const idParsed = IdSchema.safeParse(req.params)
    const bodyParsed = MessageStatusSchema.safeParse(req.body)
    if (!idParsed.success || !bodyParsed.success) {
      return reply.code(400).send({ statusCode: 400, error: 'Bad Request' })
    }

    const [result] = await app.db.execute<ResultSetHeader>(
      'UPDATE contact_messages SET status = ? WHERE id = ?',
      [bodyParsed.data.status, idParsed.data.id],
    )
    if (result.affectedRows === 0) {
      return reply.code(404).send({ statusCode: 404, error: 'Not Found' })
    }
    return reply.send({ ok: true })
  })

  app.delete('/admin/messages/:id', {
    preHandler: requireAdmin,
  }, async (req, reply) => {
    const parsed = IdSchema.safeParse(req.params)
    if (!parsed.success) {
      return reply.code(400).send({ statusCode: 400, error: 'Bad Request' })
    }

    const [result] = await app.db.execute<ResultSetHeader>(
      'DELETE FROM contact_messages WHERE id = ?',
      [parsed.data.id],
    )
    if (result.affectedRows === 0) {
      return reply.code(404).send({ statusCode: 404, error: 'Not Found' })
    }
    return reply.send({ ok: true })
  })
}
