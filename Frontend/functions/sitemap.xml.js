import { SITE, apiBase, esc, isBlog } from '../functions-lib/seo.js'

const PAGES = [
  ['/', 'weekly', '1.0'],
  ['/blogs', 'daily', '0.9'],
  ['/calculators', 'monthly', '0.9'],
  ['/deepreports', 'weekly', '0.6'],
  ['/courses', 'monthly', '0.5'],
  ['/contact', 'yearly', '0.4'],
  ['/privacy', 'yearly', '0.2'],
  ['/terms', 'yearly', '0.2'],
]

export async function onRequestGet({ env }) {
  let posts = []
  try {
    const r = await fetch(`${apiBase(env)}/blogs?page=1&limit=500`, { cf: { cacheTtl: 600 } })
    if (r.ok) {
      const j = await r.json()
      posts = ((j.data && j.data.blogs) || j.blogs || []).filter(isBlog)
    }
  } catch (e) {
    // Fall back to the static pages only.
  }

  const urls = PAGES.map(
    ([p, f, pr]) => `  <url><loc>${SITE}${p}</loc><changefreq>${f}</changefreq><priority>${pr}</priority></url>`
  )
  for (const p of posts) {
    const lastmod = String(p.updated_at || p.created_at || '').slice(0, 10)
    urls.push(
      `  <url><loc>${esc(`${SITE}/blogs?post=${p.id}`)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}<changefreq>monthly</changefreq><priority>0.8</priority></url>`
    )
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=600' },
  })
}
