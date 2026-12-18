import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import type { FastifyInstance } from 'fastify'
import { resolveSafeUploadPath } from '../utils/fileValidation.js'

const MIME_BY_EXT: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  webp: 'image/webp',
}

export function publicUploadRoutes(app: FastifyInstance, uploadDir: string): void {
  app.get('/uploads/:filename', async (req, reply) => {
    const params = req.params as { filename?: string }
    const filename = params.filename ?? ''
    const filePath = resolveSafeUploadPath(uploadDir, filename)
    if (!filePath) {
      return reply.code(400).send({ statusCode: 400, error: 'Bad Request' })
    }

    try {
      const info = await stat(filePath)
      if (!info.isFile()) {
        return reply.code(404).send({ statusCode: 404, error: 'Not Found' })
      }
    } catch {
      return reply.code(404).send({ statusCode: 404, error: 'Not Found' })
    }

    const ext = filename.split('.').pop() ?? ''
    const mime = MIME_BY_EXT[ext] ?? 'application/octet-stream'

    reply.header('Content-Type', mime)
    reply.header('X-Content-Type-Options', 'nosniff')
    reply.header('Cache-Control', 'public, max-age=31536000, immutable')
    reply.header('Cross-Origin-Resource-Policy', 'cross-origin')
    return reply.send(createReadStream(filePath))
  })
}
