import { randomUUID } from 'node:crypto'
import { mkdir, unlink, writeFile } from 'node:fs/promises'
import type { FastifyInstance } from 'fastify'
import type { ResultSetHeader, RowDataPacket } from 'mysql2'
import { z } from 'zod'
import { requireAdmin } from '../../middleware/requireAdmin.js'
import {
  MAX_UPLOAD_BYTES,
  detectImageMagicBytes,
  resolveSafeUploadPath,
  sanitizeOriginalName,
} from '../../utils/fileValidation.js'

const IdSchema = z.object({
  id: z.string().regex(/^\d+$/).transform(Number),
})

export function adminUploadRoutes(app: FastifyInstance, uploadDir: string): void {
  app.get('/admin/uploads', { preHandler: requireAdmin }, async (_req, reply) => {
    const [rows] = await app.db.execute<RowDataPacket[]>(
      `SELECT id, filename, original_name, mime_type, size_bytes, created_at
       FROM media_uploads
       ORDER BY created_at DESC
       LIMIT 100`,
    )
    return reply.send({
      data: rows.map((row) => ({
        id: Number(row['id']),
        filename: String(row['filename']),
        url: `/uploads/${String(row['filename'])}`,
        original_name: String(row['original_name']),
        mime_type: String(row['mime_type']),
        size_bytes: Number(row['size_bytes']),
        created_at: row['created_at'],
      })),
    })
  })

  app.post('/admin/uploads', {
    preHandler: requireAdmin,
    config: {
      rateLimit: { max: 20, timeWindow: '15 minutes' },
    },
  }, async (req, reply) => {
    const file = await req.file()
    if (!file) {
      return reply.code(400).send({ statusCode: 400, error: 'No file provided' })
    }

    const buffer = await file.toBuffer()
    if (buffer.length === 0 || buffer.length > MAX_UPLOAD_BYTES) {
      return reply.code(413).send({
        statusCode: 413,
        error: 'File must be between 1 byte and 2 MB',
      })
    }

    const detected = detectImageMagicBytes(buffer)
    if (!detected) {
      return reply.code(400).send({
        statusCode: 400,
        error: 'Invalid image binary signature (PNG, JPEG, and WebP only)',
      })
    }

    const filename = `${randomUUID()}.${detected.ext}`
    const safePath = resolveSafeUploadPath(uploadDir, filename)
    if (!safePath) {
      return reply.code(500).send({ statusCode: 500, error: 'Upload path error' })
    }

    await mkdir(uploadDir, { recursive: true })
    await writeFile(safePath, buffer, { flag: 'wx', mode: 0o640 })

    const originalName = sanitizeOriginalName(file.filename)
    const [result] = await app.db.execute<ResultSetHeader>(
      `INSERT INTO media_uploads (filename, original_name, mime_type, size_bytes)
       VALUES (?, ?, ?, ?)`,
      [filename, originalName, detected.mime, buffer.length],
    )

    return reply.code(201).send({
      id: result.insertId,
      filename,
      url: `/uploads/${filename}`,
      mime_type: detected.mime,
      size_bytes: buffer.length,
    })
  })

  app.delete('/admin/uploads/:id', { preHandler: requireAdmin }, async (req, reply) => {
    const parsed = IdSchema.safeParse(req.params)
    if (!parsed.success) {
      return reply.code(400).send({ statusCode: 400, error: 'Bad Request' })
    }

    const [rows] = await app.db.execute<RowDataPacket[]>(
      'SELECT filename FROM media_uploads WHERE id = ? LIMIT 1',
      [parsed.data.id],
    )
    if (!rows.length) {
      return reply.code(404).send({ statusCode: 404, error: 'Not Found' })
    }

    const filename = String(rows[0]?.['filename'] ?? '')
    const safePath = resolveSafeUploadPath(uploadDir, filename)
    if (safePath) {
      await unlink(safePath).catch(() => undefined)
    }

    await app.db.execute('DELETE FROM media_uploads WHERE id = ?', [parsed.data.id])
    return reply.send({ ok: true })
  })
}
