import type { FastifyInstance } from 'fastify'
import type { RowDataPacket } from 'mysql2'

function parseJsonArray(raw: unknown): string[] {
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

export function publicPortfolioRoutes(app: FastifyInstance): void {
  app.get('/api/portfolio', {
    config: {
      rateLimit: { max: 60, timeWindow: '1 minute' },
    },
  }, async (_req, reply) => {
    const [[projects], [skills], [certificates]] = await Promise.all([
      app.db.execute<RowDataPacket[]>(
        `SELECT id, slug, title_fr, title_en, title_ar,
                summary_fr, summary_en, summary_ar,
                category, status, period, stack_json,
                image_url, live_url, github_url, featured, display_order
         FROM projects
         WHERE published = 1
         ORDER BY display_order ASC, id ASC`,
      ),
      app.db.execute<RowDataPacket[]>(
        `SELECT id, name, category, proficiency, display_order
         FROM skills
         WHERE published = 1
         ORDER BY category ASC, display_order ASC, id ASC`,
      ),
      app.db.execute<RowDataPacket[]>(
        `SELECT id, title, issuer, category, date_obtained, skills_json, image_url, display_order
         FROM certificates
         WHERE published = 1
         ORDER BY display_order ASC, date_obtained DESC`,
      ),
    ])

    return reply.send({
      projects: projects.map((row) => ({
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
        stack: parseJsonArray(row['stack_json']),
        image_url: String(row['image_url']),
        live_url: String(row['live_url']),
        github_url: String(row['github_url']),
        featured: Boolean(row['featured']),
        display_order: Number(row['display_order']),
      })),
      skills: skills.map((row) => ({
        id: Number(row['id']),
        name: String(row['name']),
        category: String(row['category']),
        proficiency: Number(row['proficiency']),
        display_order: Number(row['display_order']),
      })),
      certificates: certificates.map((row) => ({
        id: Number(row['id']),
        title: String(row['title']),
        issuer: String(row['issuer']),
        category: String(row['category']),
        date_obtained: String(row['date_obtained']).slice(0, 10),
        skills: parseJsonArray(row['skills_json']),
        image_url: String(row['image_url']),
        display_order: Number(row['display_order']),
      })),
    })
  })
}
