import { buildApp } from './app.js'

const app = await buildApp()

// GDPR auto-delete: purge contact messages older than 12 months
function scheduleGdprPurge(): void {
  const run = async (): Promise<void> => {
    try {
      await app.db.execute(
        'DELETE FROM contact_messages WHERE created_at < DATE_SUB(UTC_TIMESTAMP(), INTERVAL 12 MONTH)',
      )
    } catch (err) {
      app.log.error({ err }, 'GDPR 12-month contact purge failed')
    }
  }
  void run()
  const timer = setInterval(() => void run(), 24 * 60 * 60 * 1000)
  timer.unref()
}

const port = Number(process.env['PORT'] ?? 3000)
const host = process.env['HOST'] ?? '0.0.0.0'

try {
  await app.listen({ port, host })
  scheduleGdprPurge()
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
