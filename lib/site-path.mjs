// Next Link handles basePath itself. Use this only for raw anchors/location URLs.
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');
export function withBasePath(href, base = BASE_PATH) {
  if (!base || typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) return href;
  if (href === base || href.startsWith(base + '/')) return href;
  return base + href;
}
