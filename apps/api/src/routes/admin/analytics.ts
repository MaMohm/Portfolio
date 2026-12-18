import type { FastifyInstance } from 'fastify'
import type { RowDataPacket } from 'mysql2'
import { z } from 'zod'
import { requireAdmin } from '../../middleware/requireAdmin.js'

const RangeSchema = z.object({
  range: z.enum(['7d', '30d', '90d']).default('30d'),
})

const DAYS_BY_RANGE: Record<'7d' | '30d' | '90d', number> = {
  '7d': 7,
  '30d': 30,
  '90d': 90,
}

export function adminAnalyticsRoutes(app: FastifyInstance): void {
  app.get('/admin/analytics', {
    preHandler: requireAdmin,
  }, async (req, reply) => {
    const parsed = RangeSchema.safeParse(req.query)
    if (!parsed.success) {
      return reply.code(400).send({ statusCode: 400, error: 'Bad Request' })
    }

    const days = DAYS_BY_RANGE[parsed.data.range]

    // Aggregated queries in parallel (zero N+1 queries)
    const [[msgStats], [cmsStats]] = await Promise.all([
      app.db.execute<RowDataPacket[]>(
        `SELECT
           COUNT(*) AS total_messages,
           SUM(CASE WHEN created_at >= DATE_SUB(UTC_TIMESTAMP(), INTERVAL ? DAY) THEN 1 ELSE 0 END) AS window_messages,
           SUM(CASE WHEN status = 'unread' THEN 1 ELSE 0 END) AS unread_messages
         FROM contact_messages`,
        [days],
      ),
      app.db.execute<RowDataPacket[]>(
        `SELECT
           (SELECT COUNT(*) FROM projects WHERE published = 1) AS published_projects,
           (SELECT COUNT(*) FROM projects) AS total_projects,
           (SELECT COUNT(*) FROM skills WHERE published = 1) AS published_skills,
           (SELECT COUNT(*) FROM certificates WHERE published = 1) AS published_certificates,
           (SELECT COUNT(*) FROM media_uploads) AS total_uploads`,
      ),
    ])

    const m = (msgStats[0] ?? {}) as Record<string, unknown>
    const c = (cmsStats[0] ?? {}) as Record<string, unknown>

    return reply.send({
      range: parsed.data.range,
      days,
      messagesInRange: Number(m['window_messages'] ?? 0),
      totalMessages: Number(m['total_messages'] ?? 0),
      unreadMessages: Number(m['unread_messages'] ?? 0),
      publishedProjects: Number(c['published_projects'] ?? 0),
      totalProjects: Number(c['total_projects'] ?? 0),
      publishedSkills: Number(c['published_skills'] ?? 0),
      publishedCertificates: Number(c['published_certificates'] ?? 0),
      totalUploads: Number(c['total_uploads'] ?? 0),
    })
  })
}
