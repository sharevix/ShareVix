// /blogs?post=<id>: put the article's own title, description, canonical URL and text into the
// HTML before it reaches the browser, so search engines and link previews see the article.
// The React app then loads as usual and replaces the placeholder content inside #root.
import { SITE, apiBase, esc, plain, isBlog } from '../functions-lib/seo.js'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

class SetAttr {
  constructor(attr, value) { this.attr = attr; this.value = value }
  element(el) { el.setAttribute(this.attr, this.value) }
}
class SetText {
  constructor(value) { this.value = value }
  element(el) { el.setInnerContent(this.value) }
}
class Append {
  constructor(html) { this.html = html }
  element(el) { el.append(this.html, { html: true }) }
}

export async function onRequestGet(context) {
  const page = await context.next()
  const url = new URL(context.request.url)
  const id = url.searchParams.get('post')
  const type = page.headers.get('content-type') || ''
  if (!type.includes('text/html')) return page

  if (!id || !UUID.test(id)) {
    const canonical = `${SITE}/blogs`
    return new HTMLRewriter()
      .on('title', new SetText('Blogs: Options Mathematics Articles | ShareVix'))
      .on('link[rel="canonical"]', new SetAttr('href', canonical))
      .on('meta[property="og:url"]', new SetAttr('content', canonical))
      .transform(page)
  }

  let post = null
  try {
    const r = await fetch(`${apiBase(context.env)}/blogs/${id}`, { cf: { cacheTtl: 300 } })
    if (r.ok) {
      const j = await r.json()
      post = j.data || null
    }
  } catch (e) {
    post = null
  }
  if (!post || !post.title || !isBlog(post)) return page

  const canonical = `${SITE}/blogs?post=${post.id}`
  const title = `${post.title} | ShareVix`
  const desc = (post.description || plain(post.content)).slice(0, 300)
  const image = post.featured_image_url || `${SITE}/og-image.png`
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: desc,
    image: [image],
    datePublished: post.created_at,
    dateModified: post.updated_at || post.created_at,
    author: { '@type': 'Person', name: (post.users && post.users.name) || 'ShareVix' },
    publisher: { '@id': `${SITE}/#organization` },
    mainEntityOfPage: canonical,
    inLanguage: 'en-IN',
  }

  const article = `<article style="max-width:780px;margin:0 auto;padding:24px"><h1>${esc(post.title)}</h1>${post.content || ''}</article>`

  return new HTMLRewriter()
    .on('title', new SetText(title))
    .on('meta[name="description"]', new SetAttr('content', desc))
    .on('link[rel="canonical"]', new SetAttr('href', canonical))
    .on('meta[property="og:type"]', new SetAttr('content', 'article'))
    .on('meta[property="og:url"]', new SetAttr('content', canonical))
    .on('meta[property="og:title"]', new SetAttr('content', title))
    .on('meta[property="og:description"]', new SetAttr('content', desc))
    .on('meta[property="og:image"]', new SetAttr('content', image))
    .on('head', new Append(`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`))
    .on('#root', new Append(article))
    .transform(page)
}
