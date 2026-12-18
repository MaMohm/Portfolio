import { readFileSync } from 'node:fs'
import type { SslOptions } from 'mysql2'

/**
 * Verified TLS 1.3 configuration for MySQL 9.7 LTS.
 * In production, refuses to start without DB_SSL_CA.
 */
export function dbSslOptions(
  env: NodeJS.ProcessEnv,
  readFile: (path: string) => string = (path) => readFileSync(path, 'utf8'),
): SslOptions | undefined {
  const caPath = env['DB_SSL_CA']
  if (!caPath) {
    if (env['NODE_ENV'] === 'production') {
      throw new Error('DB_SSL_CA is required in production for verified MySQL TLS')
    }
    return undefined
  }
  return {
    ca: readFile(caPath),
    rejectUnauthorized: true,
    verifyIdentity: true,
    minVersion: 'TLSv1.3',
  }
}
