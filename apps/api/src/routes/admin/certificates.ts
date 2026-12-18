import type { FastifyInstance } from 'fastify'
import type { ResultSetHeader, RowDataPacket } from 'mysql2'
import { z } from 'zod'
import { CertificateInputSchema } from '@portfolio/shared'
import { requireAdmin } from '../../middleware/requireAdmin.js'

const IdSchema = z.object({
  id: z.string().regex(/^\d+$/).transform(Number),
})

function parseSkills(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.filter((v): v is string => typeof v === 'string')
  if (typeof raw === 'string') {
    try {
      const parsed: unknown = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed.filter((v): v is string => typeof v === 'string')
    } catch {
      return []
    }
  }
  return []
}

export function adminCertificateRoutes(app: FastifyInstance): void {
  app.get('/admin/certificates', { preHandler: requireAdmin }, async (_req, reply) => {
    const [rows] = await app.db.execute<RowDataPacket[]>(
      `SELECT id, title, issuer, category, date_obtained, skills_json, image_url, published, display_order
       FROM certificates
       ORDER BY display_order ASC, date_obtained DESC`,
    )
    return reply.send({
      data: rows.map((row) => ({
        id: Number(row['id']),
        title: String(row['title']),
        issuer: String(row['issuer']),
        category: String(row['category']),
        date_obtained: String(row['date_obtained']).slice(0, 10),
        skills: parseSkills(row['skills_json']),
        image_url: String(row['image_url']),
        published: Boolean(row['published']),
        display_order: Number(row['display_order']),
      })),
    })
  })

  app.post('/admin/certificates', { preHandler: requireAdmin }, async (req, reply) => {
    const parsed = CertificateInputSchema.safeParse(req.body)
    if (!parsed.success) {
      return reply.code(400).send({
        statusCode: 400,
        error: 'Bad Request',
        issues: parsed.error.issues,
      })
    }
    const d = parsed.data
    const [result] = await app.db.execute<ResultSetHeader>(
      `INSERT INTO certificates
        (title, issuer, category, date_obtained, skills_json, image_url, published, display_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        d.title, d.issuer, d.category, d.date_obtained,
        JSON.stringify(d.skills), d.image_url, d.published ? 1 : 0, d.display_order,
      ],
    )
    return reply.code(201).send({ id: result.insertId, ok: true })
  })

  app.put('/admin/certificates/:id', { preHandler: requireAdmin }, async (req, reply) => {
    const idParsed = IdSchema.safeParse(req.params)
    const bodyParsed = CertificateInputSchema.safeParse(req.body)
    if (!idParsed.success || !bodyParsed.success) {
      return reply.code(400).send({ statusCode: 400, error: 'Bad Request' })
    }
    const d = bodyParsed.data
    const [result] = await app.db.execute<ResultSetHeader>(
      `UPDATE certificates SET
         title = ?, issuer = ?, category = ?, date_obtained = ?,
         skills_json = ?, image_url = ?, published = ?, display_order = ?
       WHERE id = ?`,
      [
        d.title, d.issuer, d.category, d.date_obtained,
        JSON.stringify(d.skills), d.image_url, d.published ? 1 : 0, d.display_order,
        idParsed.data.id,
      ],
    )
    if (result.affectedRows === 0) {
      return reply.code(404).send({ statusCode: 404, error: 'Not Found' })
    }
    return reply.send({ ok: true })
  })

  app.delete('/admin/certificates/:id', { preHandler: requireAdmin }, async (req, reply) => {
    const parsed = IdSchema.safeParse(req.params)
    if (!parsed.success) {
      return reply.code(400).send({ statusCode: 400, error: 'Bad Request' })
    }
    const [result] = await app.db.execute<ResultSetHeader>(
      'DELETE FROM certificates WHERE id = ?',
      [parsed.data.id],
    )
    if (result.affectedRows === 0) {
      return reply.code(404).send({ statusCode: 404, error: 'Not Found' })
    }
    return reply.send({ ok: true })
  })
}
