/**
 * Google has retired the unauthenticated `?output=embed` iframe trick: every
 * variant of it — including the exact URL that was live before — now returns
 * 404 with `X-Frame-Options: SAMEORIGIN` (confirmed by hand, not assumed). A
 * Maps API key would restore a proper Google embed; absent one, we render
 * OpenStreetMap instead, which explicitly supports framing and needs no key.
 *
 * The CMS keeps storing a normal Google Maps URL in `company.mapEmbedUrl` —
 * that's still correct for the "Open in Google Maps" link-out, since direct
 * navigation (not framing) was never affected. This file only changes what
 * renders *inside* the iframe.
 */

const COORD_RE = /[?&]q=(?:loc:)?(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/

export type Coordinates = { lat: number; lng: number }

/** Pulls "q=<lat>,<lng>" or "q=loc:<lat>,<lng>" out of a stored Google Maps URL. */
export function parseMapCoordinates(mapUrl: string): Coordinates | null {
  const match = COORD_RE.exec(mapUrl)
  if (!match) return null
  const lat = Number(match[1])
  const lng = Number(match[2])
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null
  return { lat, lng }
}

/** Half-width of the embed's view box, in degrees. ~0.003 reads as a tight, building-level zoom. */
const HALF_SPAN = 0.003

export function osmEmbedUrl({ lat, lng }: Coordinates): string {
  const bbox = [lng - HALF_SPAN, lat - HALF_SPAN, lng + HALF_SPAN, lat + HALF_SPAN].join('%2C')
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`
}
