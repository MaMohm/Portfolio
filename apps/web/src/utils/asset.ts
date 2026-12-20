const BASE = import.meta.env.BASE_URL

/** Prefix a root-relative public path (e.g. /images/x.png) with the app base path. */
export function asset(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path
  return `${BASE}${path.slice(1)}`
}
