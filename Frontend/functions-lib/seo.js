// Shared helpers for Cloudflare Pages Functions (SEO only; the React app is unchanged).
export const SITE = 'https://www.sharevix.com'
export const API = 'https://share-vix-backend.sharevixhyderabad.workers.dev/api'

export function apiBase(env) {
  const v = env && env.VITE_API_URL
  return v ? `${String(v).replace(/\/+$/, '')}/api` : API
}

export function esc(s = '') {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function plain(html = '') {
  return String(html).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()
}

// Same rule as src/pages/Blog.jsx: show posts tagged "blogs", or with no tags.
export function isBlog(post) {
  const t = post.tags
  if (!t || (Array.isArray(t) && t.length === 0)) return true
  if (Array.isArray(t)) return t.some((x) => String(x).toLowerCase() === 'blogs')
  return String(t).toLowerCase() === 'blogs'
}
