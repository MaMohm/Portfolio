/**
 * True when the site is built without an API server: the contact form then opens the
 * visitor's mail program and the legal pages say so.
 */
export const VIA_EMAIL = !(import.meta.env.VITE_API_URL as string | undefined)?.trim()
