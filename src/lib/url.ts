/**
 * Base-aware internal links. The site can be served from a sub-path
 * (username.github.io/repo/) before a custom domain is connected, so every
 * internal link goes through href().
 */
const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function href(path = '/'): string {
  return BASE + path.replace(/^\/+/, '');
}

export function absolute(path: string, site: URL | undefined): string {
  return new URL(href(path), site).href;
}
