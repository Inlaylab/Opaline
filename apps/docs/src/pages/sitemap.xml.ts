import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
import { CATALOG } from '../data/catalog'
import { DOC_PAGES } from '../data/docs'
import { RELEASES } from '../data/releases'

/** Every real route, built from the same data the pages are, so a new style or guide is listed by itself. */
export const GET: APIRoute = async ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/')
  // The site changes with each release; the newest dated one stands for every page.
  const lastmod = Object.values(RELEASES)
    .map((r) => r.date)
    .filter(Boolean)
    .sort()
    .at(-1)
  const guides = await getCollection('guides')
  const paths = [
    '',
    'playground/',
    'styles/',
    ...CATALOG.map((s) => `styles/${s.id}/`),
    'examples/',
    ...DOC_PAGES.map(([id]) => `docs/${id && `${id}/`}`),
    ...guides.map((g) => `docs/${g.id}/`),
    'changelog/',
    'compare/',
    'sponsor/',
  ]
  const urls = paths
    .map(
      (p) =>
        `  <url><loc>${new URL(base + p, site).href}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`,
    )
    .join('\n')
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  )
}
