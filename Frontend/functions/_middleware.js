// Runs before every request (Cloudflare Pages Functions).
//
// Why: the site is a single-page React app, so every address gets the same index.html,
// whose canonical tag points to the homepage. Google read pages such as /calculators,
// /courses and /deepreports, and old or unknown addresses, as copies of the homepage
// ("Duplicate without user-selected canonical" in Search Console).
//
// What this does, before the HTML reaches the browser or Google:
//   1. Real pages get their own title, description and canonical URL (same values as
//      useSEO() in src/pages/*). /blogs is left to functions/blogs.js.
//   2. The old /reports address redirects permanently to /deepreports.
//   3. Login and admin pages are marked noindex.
//   4. Any other address (e.g. /index.php?do=/profile-…/info/) returns a real 404,
//      marked noindex, instead of a copy of the homepage.
// The React app itself is unchanged.
import { SITE } from '../functions-lib/seo.js'

const SUFFIX = ' | ShareVix'

// Keep in step with the useSEO() calls in src/pages and the routes in src/App.jsx.
const PAGES = {
  '/': {
    title: 'ShareVix | Quantitative Options Education',
    description:
      'ShareVix teaches the mathematics of options: put-call parity, arbitrage, Black-Scholes pricing, implied volatility, the Greeks, indicator code and trading terminals, with free calculators. For education only.',
  },
  '/calculators': {
    title: 'Options Calculators: Black-Scholes, Put-Call Parity, Implied Volatility' + SUFFIX,
    description:
      'Free options calculators: Black-Scholes pricing and Greeks, put-call parity, butterfly arbitrage check and implied volatility solver. For education only.',
  },
  '/deepreports': {
    title: 'Deep Reports' + SUFFIX,
    description: 'In-depth ShareVix research reports on options and market mathematics.',
  },
  '/courses': {
    title: 'Courses' + SUFFIX,
    description: 'ShareVix courses on the mathematics of options trading.',
  },
  '/contact': {
    title: 'Contact Us' + SUFFIX,
    description: 'Contact ShareVix about quantitative options education, calculators, courses and research.',
  },
  '/privacy': {
    title: 'Privacy Policy' + SUFFIX,
    description: 'How ShareVix collects, uses and protects your information.',
  },
  '/terms': {
    title: 'Terms of Service' + SUFFIX,
    description: 'Terms of use for the ShareVix website, calculators and educational content.',
  },
}

// Old addresses that now live elsewhere.
const REDIRECTS = {
  '/reports': '/deepreports',
}

// Real app pages that should not appear in Google.
const NOINDEX_EXACT = new Set(['/login'])
const NOINDEX_PREFIX = ['/admin/']

class SetAttr {
  constructor(attr, value) { this.attr = attr; this.value = value }
  element(el) { el.setAttribute(this.attr, this.value) }
}
class SetText {
  constructor(value) { this.value = value }
  element(el) { el.setInnerContent(this.value) }
}

function isHtml(res) {
  return (res.headers.get('content-type') || '').includes('text/html')
}

function noindex(res, status) {
  const out = new HTMLRewriter()
    .on('meta[name="robots"]', new SetAttr('content', 'noindex, nofollow'))
    .on('link[rel="canonical"]', { element: (el) => el.remove() })
    .transform(res)
  const headers = new Headers(out.headers)
  headers.set('X-Robots-Tag', 'noindex, nofollow')
  return new Response(out.body, { status: status || out.status, headers })
}

export async function onRequest(context) {
  const { request } = context
  if (request.method !== 'GET' && request.method !== 'HEAD') return context.next()

  const url = new URL(request.url)
  let path = url.pathname
  const last = path.split('/').pop()
  const ext = last.includes('.') ? last.split('.').pop().toLowerCase() : ''

  // Files (assets, sitemap.xml, robots.txt, Google verification .html) pass through,
  // except leftover .php addresses, which never existed on this site.
  if (ext && ext !== 'php') return context.next()

  // Cloudflare serves public/*.html files (e.g. the Google verification file) at their
  // address without ".html"; let those through as files too.
  if (/^\/google[0-9a-f]+$/i.test(path)) return context.next()

  // /courses/ -> /courses
  if (path.length > 1 && path.endsWith('/')) {
    const trimmed = path.replace(/\/+$/, '') || '/'
    if (PAGES[trimmed] || REDIRECTS[trimmed] || trimmed === '/blogs') {
      return Response.redirect(SITE + trimmed + url.search, 301)
    }
  }

  if (REDIRECTS[path]) return Response.redirect(SITE + REDIRECTS[path], 301)

  // functions/blogs.js sets the tags for /blogs and each post.
  if (path === '/blogs') return context.next()

  const res = await context.next()
  if (!isHtml(res)) return res

  const page = PAGES[path]
  if (page) {
    const canonical = SITE + path
    return new HTMLRewriter()
      .on('title', new SetText(page.title))
      .on('meta[name="description"]', new SetAttr('content', page.description))
      .on('meta[name="robots"]', new SetAttr('content', 'index, follow'))
      .on('link[rel="canonical"]', new SetAttr('href', canonical))
      .on('meta[property="og:url"]', new SetAttr('content', canonical))
      .on('meta[property="og:title"]', new SetAttr('content', page.title))
      .on('meta[property="og:description"]', new SetAttr('content', page.description))
      .transform(res)
  }

  if (NOINDEX_EXACT.has(path) || NOINDEX_PREFIX.some((p) => path.startsWith(p))) {
    return noindex(res)
  }

  // Anything else is not a page on this site.
  return noindex(res, 404)
}
