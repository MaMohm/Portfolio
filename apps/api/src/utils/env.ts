/** Read a required environment variable or fail fast on startup. */
export function requiredEnv(key: string): string {
  const val = process.env[key]
  if (!val) throw new Error(`Missing required env var: ${key}`)
  return val
}
