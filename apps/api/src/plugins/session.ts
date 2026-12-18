import fp from 'fastify-plugin'
import { randomBytes, createHmac, createHash, timingSafeEqual } from 'node:crypto'
import type { FastifyInstance } from 'fastify'
import type { RowDataPacket } from 'mysql2'
import { requiredEnv } from '../utils/env.js'

const SESSION_TTL_MS = 30 * 60 * 1000
export const COOKIE_NAME = 'admin_sid'

function hmac(id: string, secret: string): string {
  return createHmac('sha256', secret).update(id).digest('hex')
}

function sha256(id: string): string {
  return createHash('sha256').update(id).digest('hex')
}

function parseCookie(raw: string): { id: string; sig: string } | null {
  const dot = raw.lastIndexOf('.')
  if (dot === -1) return null
  return { id: raw.slice(0, dot), sig: raw.slice(dot + 1) }
}

declare module 'fastify' {
  interface FastifyInstance {
    createSession(): Promise<string>
    destroySession(raw: string): Promise<void>
    validateSession(raw: string): Promise<boolean>
  }
}

/**
 * MySQL-backed admin session store (stores SHA-256 token hash only).
 * Falls back gracefully when admin_sessions table is purged periodically.
 */
export default fp(function sessionPlugin(app: FastifyInstance): void {
  const secret = requiredEnv('ADMIN_SESSION_SECRET')

  const purge = setInterval(() => {
    void app.db
      .execute('DELETE FROM admin_sessions WHERE expires_at < UTC_TIMESTAMP()')
      .catch((err: unknown) => app.log.error({ err }, 'Admin session purge failed'))
  }, 15 * 60 * 1000)
  purge.unref()

  app.decorate('createSession', async (): Promise<string> => {
    const id = randomBytes(32).toString('hex')
    const sig = hmac(id, secret)
    const tokenHash = sha256(id)
    const expiresAt = new Date(Date.now() + SESSION_TTL_MS)

    await app.db.execute(
      'INSERT INTO admin_sessions (token_hash, expires_at) VALUES (?, ?)',
      [tokenHash, expiresAt],
    )
    return `${id}.${sig}`
  })

  app.decorate('destroySession', async (raw: string): Promise<void> => {
    const parsed = parseCookie(raw)
    if (!parsed) return
    await app.db.execute(
      'DELETE FROM admin_sessions WHERE token_hash = ?',
      [sha256(parsed.id)],
    )
  })

  app.decorate('validateSession', async (raw: string): Promise<boolean> => {
    const parsed = parseCookie(raw)
    if (!parsed) return false

    const expected = hmac(parsed.id, secret)
    const aBuf = Buffer.from(parsed.sig)
    const bBuf = Buffer.from(expected)
    if (aBuf.length !== bBuf.length) return false
    if (!timingSafeEqual(aBuf, bBuf)) return false

    const tokenHash = sha256(parsed.id)
    const [rows] = await app.db.execute<RowDataPacket[]>(
      'SELECT expires_at FROM admin_sessions WHERE token_hash = ? AND expires_at > UTC_TIMESTAMP() LIMIT 1',
      [tokenHash],
    )
    if (!rows.length) return false

    // Sliding window session renewal
    const nextExpiry = new Date(Date.now() + SESSION_TTL_MS)
    await app.db.execute(
      'UPDATE admin_sessions SET expires_at = ? WHERE token_hash = ?',
      [nextExpiry, tokenHash],
    )
    return true
  })

  app.addHook('onClose', () => {
    clearInterval(purge)
  })
}, { name: 'session', dependencies: ['db'] })
