import { describe, it, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { createChallenge, solveChallenge } from 'altcha-lib'
import bcrypt from 'bcryptjs'
import { authenticator } from 'otplib'
import { dbSslOptions } from '../src/utils/dbTls.js'
import {
  detectImageMagicBytes,
  isValidStoredFilename,
  resolveSafeUploadPath,
} from '../src/utils/fileValidation.js'
import { consumeSolution, resetReplayCache } from '../src/utils/altchaReplay.js'
import { buildApp } from '../src/app.js'

describe('Security utilities', () => {
  it('detects PNG, JPEG, WebP magic bytes and rejects disguised scripts', () => {
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0])
    const jpg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0])
    const webp = Buffer.from('RIFF\x00\x00\x00\x00WEBP', 'latin1')
    const svg = Buffer.from('<svg onload=alert(1)></svg>', 'utf8')
    const php = Buffer.from('<?php system($_GET["c"]); ?>', 'utf8')

    assert.deepEqual(detectImageMagicBytes(png), { ext: 'png', mime: 'image/png' })
    assert.deepEqual(detectImageMagicBytes(jpg), { ext: 'jpg', mime: 'image/jpeg' })
    assert.deepEqual(detectImageMagicBytes(webp), { ext: 'webp', mime: 'image/webp' })
    assert.equal(detectImageMagicBytes(svg), null)
    assert.equal(detectImageMagicBytes(php), null)
  })

  it('prevents path traversal and rejects non-UUID filenames', () => {
    const valid = '123e4567-e89b-12d3-a456-426614174000.webp'
    assert.equal(isValidStoredFilename(valid), true)
    assert.equal(isValidStoredFilename('../../etc/passwd'), false)
    assert.equal(isValidStoredFilename('123e4567-e89b-12d3-a456-426614174000.svg'), false)
    assert.ok(resolveSafeUploadPath('/tmp/uploads', valid)?.endsWith(valid))
    assert.equal(resolveSafeUploadPath('/tmp/uploads', '../secret.png'), null)
  })

  it('requires DB_SSL_CA in production', () => {
    assert.throws(() => dbSslOptions({ NODE_ENV: 'production' }), /DB_SSL_CA/)
    assert.equal(dbSslOptions({ NODE_ENV: 'development' }), undefined)
    const tls = dbSslOptions({ NODE_ENV: 'production', DB_SSL_CA: '/ca.pem' }, () => 'CERT')
    assert.equal(tls?.minVersion, 'TLSv1.3')
    assert.equal(tls?.rejectUnauthorized, true)
  })
})

describe('Fastify API routes & security guards', () => {
  const hmacKey = 'test-hmac-secret-32-chars-minimum!!'
  const totpSecret = authenticator.generateSecret()
  let passwordHash: string

  beforeEach(async () => {
    resetReplayCache()
    process.env['NODE_ENV'] = 'test'
    process.env['ALTCHA_HMAC_KEY'] = hmacKey
    process.env['ADMIN_TOTP_SECRET'] = totpSecret
    process.env['ADMIN_SESSION_SECRET'] = 'session-secret-test-value-hex'
    passwordHash = await bcrypt.hash('StrongPass!2026', 4)
    process.env['ADMIN_PASSWORD_HASH'] = passwordHash
  })

  it('accepts a valid ALTCHA contact submission once and rejects replay', async () => {
    const inserted: unknown[][] = []
    const app = await buildApp({
      registerDb: false,
      logger: false,
      smtp: { transport: null, from: 'noreply@marwandev.com', to: 'contact@marwandev.com' },
    })

    app.decorate('db', {
      execute: async (_sql: string, params?: unknown[]) => {
        if (params) inserted.push(params)
        return [[], []]
      },
    } as never)
    app.decorate('createSession', async () => 'sid.sig')
    app.decorate('destroySession', async () => undefined)
    app.decorate('validateSession', async () => false)

    const challenge = await createChallenge({
      hmacKey,
      maxNumber: 5000,
      expires: new Date(Date.now() + 60_000),
    })
    const { promise } = solveChallenge(challenge.challenge, challenge.salt, challenge.algorithm, challenge.maxnumber)
    const solution = await promise
    assert.ok(solution)

    const payload = Buffer.from(
      JSON.stringify({
        algorithm: challenge.algorithm,
        challenge: challenge.challenge,
        number: solution.number,
        salt: challenge.salt,
        signature: challenge.signature,
      }),
    ).toString('base64')

    const body = {
      name: 'Alice Dupont',
      email: 'alice@example.com',
      company: 'Studio Test',
      message: 'Bonjour, je souhaite discuter dun projet web Full-Stack.',
      challenge: payload,
      consent: true,
    }

    const res1 = await app.inject({ method: 'POST', url: '/contact', payload: body })
    assert.equal(res1.statusCode, 202)
    assert.equal(inserted.length, 1)

    // Replay of same ALTCHA solution must fail with 400
    const res2 = await app.inject({ method: 'POST', url: '/contact', payload: body })
    assert.equal(res2.statusCode, 400)

    await app.close()
  })

  it('blocks /admin/login without X-Requested-With CSRF header and enforces TOTP', async () => {
    const app = await buildApp({
      registerDb: false,
      logger: false,
      smtp: { transport: null, from: 'noreply@marwandev.com', to: 'contact@marwandev.com' },
    })
    app.decorate('db', { execute: async () => [[], []] } as never)
    app.decorate('createSession', async () => 'token.sig')
    app.decorate('destroySession', async () => undefined)
    app.decorate('validateSession', async (raw: string) => raw === 'token.sig')

    const code = authenticator.generate(totpSecret)

    // Missing CSRF header -> 403
    const noCsrf = await app.inject({
      method: 'POST',
      url: '/admin/login',
      payload: { password: 'StrongPass!2026', totp: code },
    })
    assert.equal(noCsrf.statusCode, 403)

    // Valid password + TOTP + CSRF header -> 200 with HttpOnly SameSite=Strict cookie
    const okRes = await app.inject({
      method: 'POST',
      url: '/admin/login',
      headers: { 'x-requested-with': 'fetch' },
      payload: { password: 'StrongPass!2026', totp: code },
    })
    assert.equal(okRes.statusCode, 200)
    const setCookie = String(okRes.headers['set-cookie'] ?? '')
    assert.match(setCookie, /HttpOnly/i)
    assert.match(setCookie, /SameSite=Strict/i)

    // Verify HSTS is NOT emitted by Fastify (delegated to shared Caddy)
    assert.equal(okRes.headers['strict-transport-security'], undefined)

    await app.close()
  })

  it('rejects malformed replay payload safely', () => {
    assert.equal(consumeSolution('not-valid-base64'), false)
  })
})
