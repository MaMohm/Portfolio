import fp from 'fastify-plugin'
import mysql from 'mysql2/promise'
import type { FastifyInstance } from 'fastify'
import { requiredEnv } from '../utils/env.js'
import { dbSslOptions } from '../utils/dbTls.js'

declare module 'fastify' {
  interface FastifyInstance {
    db: mysql.Pool
  }
}

export default fp(function dbPlugin(app: FastifyInstance): void {
  const pool = mysql.createPool({
    host: process.env['DB_HOST'] ?? 'localhost',
    port: Number(process.env['DB_PORT'] ?? 3306),
    database: requiredEnv('DB_NAME'),
    user: requiredEnv('DB_USER'),
    password: requiredEnv('DB_PASS'),
    ssl: dbSslOptions(process.env),
    connectionLimit: 10,
    waitForConnections: true,
    charset: 'utf8mb4',
    timezone: '+00:00',
  })

  app.decorate('db', pool)

  app.addHook('onClose', async () => {
    await pool.end()
  })
}, { name: 'db' })
