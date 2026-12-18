import { resolve } from 'node:path'
import Fastify from 'fastify'
import type { FastifyInstance } from 'fastify'
import cors from '@fastify/cors'
import rateLimit from '@fastify/rate-limit'
import helmet from '@fastify/helmet'
import cookie from '@fastify/cookie'
import multipart from '@fastify/multipart'
import dbPlugin from './plugins/db.js'
import sessionPlugin from './plugins/session.js'
import { createSmtpConfig, type SmtpConfig } from './plugins/smtp.js'
import { healthRoutes } from './routes/health.js'
import { challengeRoutes } from './routes/challenge.js'
import { contactRoutes } from './routes/contact.js'
import { publicPortfolioRoutes } from './routes/publicPortfolio.js'
import { publicUploadRoutes } from './routes/uploads.js'
import { adminAuthRoutes } from './routes/admin/auth.js'
import { adminAnalyticsRoutes } from './routes/admin/analytics.js'
import { adminMessageRoutes } from './routes/admin/messages.js'
import { adminProjectRoutes } from './routes/admin/projects.js'
import { adminSkillRoutes } from './routes/admin/skills.js'
import { adminCertificateRoutes } from './routes/admin/certificates.js'
import { adminUploadRoutes } from './routes/admin/uploads.js'
import { MAX_UPLOAD_BYTES } from './utils/fileValidation.js'

export interface BuildAppOptions {
  registerDb?: boolean
  smtp?: SmtpConfig
  uploadDir?: string
  logger?: boolean
}

export async function buildApp(options: BuildAppOptions = {}): Promise<FastifyInstance> {
  const isProd = process.env['NODE_ENV'] === 'production'
  const corsOrigin = process.env['CORS_ORIGIN'] ?? 'https://marwandev.com'
  const adminOrigin = process.env['ADMIN_ORIGIN'] ?? corsOrigin
  const uploadDir = options.uploadDir ?? process.env['UPLOAD_DIR'] ?? resolve(process.cwd(), 'uploads')

  const app = Fastify({
    logger: options.logger ?? true,
    // Exact 1-hop trustProxy behind shared Caddy (Fastify 5 fails closed on numeric 1)
    trustProxy: (_address: string, hop: number) => hop === 0,
    bodyLimit: 64 * 1024,
  })

  // Security headers; HSTS disabled because shared Caddy terminates TLS and emits HSTS
  await app.register(helmet, {
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'none'"],
        scriptSrc: ["'none'"],
        styleSrc: ["'none'"],
        imgSrc: ["'self'"],
        connectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        baseUri: ["'none'"],
        formAction: ["'none'"],
        objectSrc: ["'none'"],
      },
    },
    crossOriginOpenerPolicy: { policy: 'same-origin' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    hsts: false,
  })

  await app.register(cors, {
    origin: isProd ? [corsOrigin, adminOrigin] : true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true,
  })

  await app.register(rateLimit, {
    global: false,
    keyGenerator: (req) => req.ip,
  })

  await app.register(cookie)
  await app.register(multipart, {
    limits: {
      fileSize: MAX_UPLOAD_BYTES,
      files: 1,
      fields: 5,
    },
  })

  if (options.registerDb !== false) {
    await app.register(dbPlugin)
    await app.register(sessionPlugin)
  }

  // CSRF + Origin guard on all state-changing /admin/* routes
  app.addHook('preHandler', async (req, reply) => {
    if (req.url !== '/admin' && !req.url.startsWith('/admin/')) return
    if (req.method === 'GET' || req.method === 'OPTIONS' || req.method === 'HEAD') return

    const requestedWith = req.headers['x-requested-with']
    if (requestedWith !== 'fetch') {
      return reply.code(403).send({ statusCode: 403, error: 'Missing CSRF header' })
    }

    if (isProd) {
      const origin = req.headers['origin']
      if (origin !== adminOrigin && origin !== corsOrigin) {
        return reply.code(403).send({ statusCode: 403, error: 'Invalid Origin' })
      }
    }
  })

  const smtp = options.smtp ?? createSmtpConfig()

  healthRoutes(app)
  challengeRoutes(app)
  contactRoutes(app, smtp)
  publicPortfolioRoutes(app)
  publicUploadRoutes(app, uploadDir)
  adminAuthRoutes(app)
  adminAnalyticsRoutes(app)
  adminMessageRoutes(app)
  adminProjectRoutes(app)
  adminSkillRoutes(app)
  adminCertificateRoutes(app)
  adminUploadRoutes(app, uploadDir)

  return app
}
