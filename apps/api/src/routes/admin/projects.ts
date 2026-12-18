import type { FastifyInstance } from 'fastify'
import type { ResultSetHeader, RowDataPacket } from 'mysql2'
import { z } from 'zod'
import { ProjectInputSchema } from '@portfolio/shared'
import { requireAdmin } from '../../middleware/requireAdmin.js'

const IdSchema = z.object({
  id: z.string().regex(/^\d+$/).transform(Number),
})

function parseStack(raw: unknown): string[] {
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

export function adminProjectRoutes(app: FastifyInstance): void {
  app.get('/admin/projects', { preHandler: requireAdmin }, async (_req, reply) => {
    const [rows] = await app.db.execute<RowDataPacket[]>(
      `SELECT id, slug, title_fr, title_en, title_ar,
              summary_fr, summary_en, summary_ar,
              category, status, period, stack_json,
              image_url, live_url, github_url, featured, published, display_order, updated_at
       FROM projects
       ORDER BY display_order ASC, id DESC`,
    )
    return reply.send({
      data: rows.map((row) => ({
        id: Number(row['id']),
        slug: String(row['slug']),
        title_fr: String(row['title_fr']),
        title_en: String(row['title_en']),
        title_ar: String(row['title_ar']),
        summary_fr: String(row['summary_fr']),
        summary_en: String(row['summary_en']),
        summary_ar: String(row['summary_ar']),
        category: String(row['category']),
        status: String(row['status']),
        period: String(row['period']),
        stack: parseStack(row['stack_json']),
        image_url: String(row['image_url']),
        live_url: String(row['live_url']),
        github_url: String(row['github_url']),
        featured: Boolean(row['featured']),
        published: Boolean(row['published']),
        display_order: Number(row['display_order']),
        updated_at: row['updated_at'],
      })),
    })
  })

  app.post('/admin/projects', { preHandler: requireAdmin }, async (req, reply) => {
    const parsed = ProjectInputSchema.safeParse(req.body)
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
        `INSERT INTO projects
          (slug, title_fr, title_en, title_ar, summary_fr, summary_en, summary_ar,
           category, status, period, stack_json, image_url, live_url, github_url,
           featured, published, display_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          d.slug, d.title_fr, d.title_en, d.title_ar,
          d.summary_fr, d.summary_en, d.summary_ar,
          d.category, d.status, d.period, JSON.stringify(d.stack),
          d.image_url, d.live_url, d.github_url,
          d.featured ? 1 : 0, d.published ? 1 : 0, d.display_order,
        ],
      )
      return reply.code(201).send({ id: result.insertId, ok: true })
    } catch (err: unknown) {
      const code = (err as { errno?: number })?.errno
      if (code === 1062) {
        return reply.code(409).send({ statusCode: 409, error: 'Slug already exists' })
      }
      throw err
    }
  })

  app.put('/admin/projects/:id', { preHandler: requireAdmin }, async (req, reply) => {
    const idParsed = IdSchema.safeParse(req.params)
    const bodyParsed = ProjectInputSchema.safeParse(req.body)
    if (!idParsed.success || !bodyParsed.success) {
      return reply.code(400).send({ statusCode: 400, error: 'Bad Request' })
    }
    const d = bodyParsed.data
    try {
      const [result] = await app.db.execute<ResultSetHeader>(
        `UPDATE projects SET
           slug = ?, title_fr = ?, title_en = ?, title_ar = ?,
           summary_fr = ?, summary_en = ?, summary_ar = ?,
           category = ?, status = ?, period = ?, stack_json = ?,
           image_url = ?, live_url = ?, github_url = ?,
           featured = ?, published = ?, display_order = ?
         WHERE id = ?`,
        [
          d.slug, d.title_fr, d.title_en, d.title_ar,
          d.summary_fr, d.summary_en, d.summary_ar,
          d.category, d.status, d.period, JSON.stringify(d.stack),
          d.image_url, d.live_url, d.github_url,
          d.featured ? 1 : 0, d.published ? 1 : 0, d.display_order,
          idParsed.data.id,
        ],
      )
      if (result.affectedRows === 0) {
        return reply.code(404).send({ statusCode: 404, error: 'Not Found' })
      }
      return reply.send({ ok: true })
    } catch (err: unknown) {
      const code = (err as { errno?: number })?.errno
      if (code === 1062) {
        return reply.code(409).send({ statusCode: 409, error: 'Slug already exists' })
      }
      throw err
    }
  })

  app.delete('/admin/projects/:id', { preHandler: requireAdmin }, async (req, reply) => {
    const parsed = IdSchema.safeParse(req.params)
    if (!parsed.success) {
      return reply.code(400).send({ statusCode: 400, error: 'Bad Request' })
    }
    const [result] = await app.db.execute<ResultSetHeader>(
      'DELETE FROM projects WHERE id = ?',
      [parsed.data.id],
    )
    if (result.affectedRows === 0) {
      return reply.code(404).send({ statusCode: 404, error: 'Not Found' })
    }
    return reply.send({ ok: true })
  })
}
