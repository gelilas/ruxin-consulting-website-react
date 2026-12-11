import { useEffect } from 'react'

/**
 * Canonical origin of the public site. Search engines treat the apex and any
 * other host (IP address, www, a staging domain) as different sites, so every
 * canonical/og URL is built from this one value, never from window.location.
 */
export const SITE_URL = (
  (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://ruxinconsulting.com'
).replace(/\/$/, '')

// Keep in sync with the static <title>/<meta name="description"> in index.html.
// Crawlers that don't run JavaScript (WhatsApp, LinkedIn, Facebook previews)
// only ever see index.html, so those two copies matter on their own.
export const DEFAULT_TITLE = 'Ruxin Consulting | Investment & FDI Consultancy in Ethiopia'
export const DEFAULT_DESCRIPTION =
  'Ruxin Consulting helps businesses establish, operate and grow in Ethiopia: investment consultancy, customs clearing, financial reporting, recruitment and legal advisory.'

type PageMeta = {
  title: string
  description?: string
  /** Path of this page on the canonical origin, e.g. "/events/my-event". */
  path: string
  /** Keep the page out of search results (404s, missing items). */
  noindex?: boolean
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Sets the title, description, canonical URL, social tags and robots directive
 * for the current route. Googlebot renders JavaScript, so this is what it
 * reads for every page after the first.
 */
export function usePageMeta({ title, description = DEFAULT_DESCRIPTION, path, noindex = false }: PageMeta) {
  useEffect(() => {
    const url = `${SITE_URL}${path === '/' ? '/' : path}`

    document.title = title
    upsertMeta('name', 'description', description)
    upsertCanonical(url)
    upsertMeta(
      'name',
      'robots',
      noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1',
    )

    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
  }, [title, description, path, noindex])
}
