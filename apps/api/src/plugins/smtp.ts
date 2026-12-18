import nodemailer from 'nodemailer'
import type { Transporter } from 'nodemailer'

export interface SmtpConfig {
  transport: Transporter | null
  from: string
  to: string
}

export function createSmtpConfig(env: NodeJS.ProcessEnv = process.env): SmtpConfig {
  const host = env['SMTP_HOST']
  const user = env['SMTP_USER']
  const pass = env['SMTP_PASS']
  const to = env['SMTP_TO'] ?? 'contact@marwandev.com'
  const from = env['SMTP_FROM'] ?? user ?? 'noreply@marwandev.com'

  if (!host || !user || !pass) {
    if (env['NODE_ENV'] === 'production') {
      throw new Error('SMTP_HOST, SMTP_USER, and SMTP_PASS are required in production')
    }
    return { transport: null, from, to }
  }

  const transport = nodemailer.createTransport({
    host,
    port: Number(env['SMTP_PORT'] ?? 465),
    secure: env['SMTP_SECURE'] !== 'false',
    auth: { user, pass },
    connectionTimeout: 5_000,
    greetingTimeout: 5_000,
    socketTimeout: 10_000,
  })

  return { transport, from, to }
}
