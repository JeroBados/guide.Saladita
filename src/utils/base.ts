/**
 * The guide lives at lasaladitarentals.com/guide, inside the main site, so
 * everything it earns in Google counts for the domain where people book.
 *
 * Pages keep writing the paths they always wrote ('/', '/es/', '/get-there',
 * '/media/hero.jpg') and pass them through withBase, which puts /guide in
 * front. The prefix comes from astro.config's `base`; change it there, not here.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** The main site the guide now belongs to. */
export const SITE = 'https://lasaladitarentals.com';

/**
 * No trailing slash: the main site answers /guide/es/ with a redirect to
 * /guide/es, and a canonical or a link that redirects is one Google discounts.
 */
export function withBase(path: string): string {
  if (/^[a-z]+:\/\//i.test(path) || path.startsWith('#')) return path;
  const joined = `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
  return joined.length > 1 ? joined.replace(/\/+$/, '') : joined;
}
