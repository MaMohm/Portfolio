import type { FastifyInstance } from 'fastify'
import type { ResultSetHeader, RowDataPacket } from 'mysql2'
import { z } from 'zod'
import { SkillInputSchema } from '@portfolio/shared'
import { requireAdmin } from '../../middleware/requireAdmin.js'

const IdSchema = z.object({
  id: z.string().regex(/^\d+$/).transform(Number),
})

export function adminSkillRoutes(app: FastifyInstance): void {
  app.get('/admin/skills', { preHandler: requireAdmin }, async (_req, reply) => {
    const [rows] = await app.db.execute<RowDataPacket[]>(
      `SELECT id, name, category, proficiency, display_order, published, updated_at
       FROM skills
       ORDER BY category ASC, display_order ASC, id ASC`,
    )
    return reply.send({
      data: rows.map((row) => ({
        id: Number(row['id']),
        name: String(row['name']),
        category: String(row['category']),
        proficiency: Number(row['proficiency']),
        display_order: Number(row['display_order']),
        published: Boolean(row['published']),
        updated_at: row['updated_at'],
      })),
    })
  })

  app.post('/admin/skills', { preHandler: requireAdmin }, async (req, reply) => {
    const parsed = SkillInputSchema.safeParse(req.body)
    if (!parsed.success) {
      return reply.code(400).send({
        statusCode: 400,
        error: 'Bad Request',
        issues: parsed.error.issues,
      })
    }
    const d = parsed.data
    try {
      const [result] = await app.db.execute<ResultSetHeader>(
        `INSERT INTO skills (name, category, proficiency, display_order, published)
         VALUES (?, ?, ?, ?, ?)`,
        [d.name, d.category, d.proficiency, d.display_order, d.published ? 1 : 0],
      )
      return reply.code(201).send({ id: result.insertId, ok: true })
    } catch (err: unknown) {
      if ((err as { errno?: number })?.errno === 1062) {
        return reply.code(409).send({ statusCode: 409, error: 'Skill already exists in this category' })
      }
      throw err
    }
  })

  app.put('/admin/skills/:id', { preHandler: requireAdmin }, async (req, reply) => {
    const idParsed = IdSchema.safeParse(req.params)
    const bodyParsed = SkillInputSchema.safeParse(req.body)
    if (!idParsed.success || !bodyParsed.success) {
      return reply.code(400).send({ statusCode: 400, error: 'Bad Request' })
    }
    const d = bodyParsed.data
    const [result] = await app.db.execute<ResultSetHeader>(
      `UPDATE skills SET name = ?, category = ?, proficiency = ?, display_order = ?, published = ?
       WHERE id = ?`,
      [d.name, d.category, d.proficiency, d.display_order, d.published ? 1 : 0, idParsed.data.id],
    )
    if (result.affectedRows === 0) {
      return reply.code(404).send({ statusCode: 404, error: 'Not Found' })
    }
    return reply.send({ ok: true })
  })

  app.delete('/admin/skills/:id', { preHandler: requireAdmin }, async (req, reply) => {
    const parsed = IdSchema.safeParse(req.params)
    if (!parsed.success) {
      return reply.code(400).send({ statusCode: 400, error: 'Bad Request' })
    }
    const [result] = await app.db.execute<ResultSetHeader>(
      'DELETE FROM skills WHERE id = ?',
      [parsed.data.id],
    )
    if (result.affectedRows === 0) {
      return reply.code(404).send({ statusCode: 404, error: 'Not Found' })
    }
    return reply.send({ ok: true })
  })
}
