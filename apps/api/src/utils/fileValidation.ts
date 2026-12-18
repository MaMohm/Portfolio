import { resolve, sep } from 'node:path'

export const MAX_UPLOAD_BYTES = 2 * 1024 * 1024 // 2 MB

export interface DetectedImageType {
  ext: 'png' | 'jpg' | 'webp'
  mime: 'image/png' | 'image/jpeg' | 'image/webp'
}

/**
 * Inspect magic bytes directly instead of trusting client Content-Type or filename.
 */
export function detectImageMagicBytes(buf: Buffer): DetectedImageType | null {
  if (buf.length < 12) return null

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return { ext: 'png', mime: 'image/png' }
  }

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' }
  }

  // WebP: "RIFF" .... "WEBP"
  if (
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { ext: 'webp', mime: 'image/webp' }
  }

  return null
}

const SAFE_FILENAME_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|webp)$/

export function isValidStoredFilename(filename: string): boolean {
  return SAFE_FILENAME_RE.test(filename)
}

/**
 * Resolve upload file path while guaranteeing it remains inside uploadDir.
 */
export function resolveSafeUploadPath(uploadDir: string, filename: string): string | null {
  if (!isValidStoredFilename(filename)) return null
  const baseDir = resolve(uploadDir)
  const target = resolve(baseDir, filename)
  if (!target.startsWith(baseDir + sep)) return null
  return target
}

export function sanitizeOriginalName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 200) || 'image'
}
