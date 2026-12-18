export const CHALLENGE_TTL_MS = 10 * 60 * 1000
const MAX_ENTRIES = 10_000

const used = new Map<string, number>()

interface SignedParts {
  signature: string
  expiresAt: number
}

function signedParts(payload: string): SignedParts | null {
  try {
    const decoded: unknown = JSON.parse(Buffer.from(payload, 'base64').toString('utf8'))
    if (typeof decoded !== 'object' || decoded === null) return null
    const { salt, signature } = decoded as { salt?: unknown; signature?: unknown }
    if (typeof salt !== 'string' || typeof signature !== 'string') return null
    const seconds = Number(new URLSearchParams(salt.split('?')[1] ?? '').get('expires'))
    if (!Number.isInteger(seconds) || seconds <= 0) return null
    return { signature, expiresAt: seconds * 1000 }
  } catch {
    return null
  }
}

function prune(now: number): void {
  for (const [signature, expiresAt] of used) {
    if (expiresAt <= now) used.delete(signature)
  }
}

export function consumeSolution(payload: string, now = Date.now()): boolean {
  const parts = signedParts(payload)
  if (parts === null || parts.expiresAt <= now) return false
  if (used.has(parts.signature)) return false

  if (used.size >= MAX_ENTRIES) {
    prune(now)
    if (used.size >= MAX_ENTRIES) return false
  }
  used.set(parts.signature, parts.expiresAt)
  return true
}

export function resetReplayCache(): void {
  used.clear()
}
