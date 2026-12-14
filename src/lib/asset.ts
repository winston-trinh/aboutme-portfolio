/** Prefix root-relative paths ('/bubble.webp') with the deploy base; leave URLs, mailto and hashes alone. */
export function asset(path: string): string {
  if (!path.startsWith('/')) return path
  return import.meta.env.BASE_URL + path.slice(1)
}

/** Same rule as the classic site's contact links: web pages and PDFs open in a new tab. */
export function isExternal(url: string): boolean {
  return url.startsWith('http') || url.endsWith('.pdf')
}
