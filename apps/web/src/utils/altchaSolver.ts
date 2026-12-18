export interface AltchaChallenge {
  algorithm: string
  challenge: string
  maxnumber: number
  salt: string
  signature: string
}

async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

/**
 * Pure Web Crypto API ALTCHA proof-of-work solver (zero third-party scripts).
 */
export async function solveAltchaChallenge(ch: AltchaChallenge): Promise<string> {
  const max = Math.min(ch.maxnumber, 500_000)
  for (let n = 0; n <= max; n++) {
    const hash = await sha256Hex(`${ch.salt}${n}`)
    if (hash === ch.challenge) {
      const payload = JSON.stringify({
        algorithm: ch.algorithm,
        challenge: ch.challenge,
        number: n,
        salt: ch.salt,
        signature: ch.signature,
      })
      return btoa(payload)
    }
  }
  throw new Error('Unable to solve ALTCHA challenge within bounds')
}
