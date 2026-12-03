import { useEffect } from 'react'

export const SITE_URL = 'https://www.sharevix.com'
export const SITE_NAME = 'ShareVix'
export const DEFAULT_DESCRIPTION =
  'ShareVix teaches the mathematics of options: put-call parity, arbitrage, Black-Scholes pricing, implied volatility, Pine Script indicators and trading terminals, with free calculators. For education only.'

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Sets the page title, description, canonical URL and social tags.
 * path is the canonical path, e.g. "/calculators" or "/blogs?post=<id>".
 */
export function useSEO({ title, description, path = '/', image, noindex = false }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Quantitative Options Education`
    const desc = (description || DEFAULT_DESCRIPTION).replace(/\s+/g, ' ').trim().slice(0, 300)
    const url = SITE_URL + path

    document.title = fullTitle
    setMeta('name', 'description', desc)
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', desc)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:type', path.startsWith('/blogs?post=') ? 'article' : 'website')
    setMeta('property', 'og:image', image || `${SITE_URL}/og-image.png`)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setCanonical(url)
  }, [title, description, path, image, noindex])
}
