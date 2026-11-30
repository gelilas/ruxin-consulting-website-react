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

export type Coordinates = { lat: number; lng: number }

function toCoords(rawLat: string, rawLng: string): Coordinates | null {
  const lat = Number(rawLat)
  const lng = Number(rawLng)
  return Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : null
}

// A full Google Maps /place/ share link ("@lat,lng,17z/data=...!3dlat!4dlng...")
// carries TWO different coordinates, and they can be far apart:
//   - "@lat,lng" is wherever the map camera happened to be panned to when the
//     link was generated - it drifts with scrolling and is NOT the business.
//   - "!3dlat!4dlng" is the verified place pin itself. Always prefer this one.
const PIN_RE = /!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/
const QUERY_RE = /[?&]q=(?:loc:)?(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/
const VIEWPORT_RE = /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?),/

/** Pulls coordinates out of whatever Google Maps URL ends up pasted into the CMS. */
export function parseMapCoordinates(mapUrl: string): Coordinates | null {
  const pin = PIN_RE.exec(mapUrl)
  if (pin) return toCoords(pin[1], pin[2])

  const query = QUERY_RE.exec(mapUrl)
  if (query) return toCoords(query[1], query[2])

  const viewport = VIEWPORT_RE.exec(mapUrl)
  if (viewport) return toCoords(viewport[1], viewport[2])

  return null
}

/** Half-width of the embed's view box, in degrees. ~0.003 reads as a tight, building-level zoom. */
const HALF_SPAN = 0.003

export function osmEmbedUrl({ lat, lng }: Coordinates): string {
  const bbox = [lng - HALF_SPAN, lat - HALF_SPAN, lng + HALF_SPAN, lat + HALF_SPAN].join('%2C')
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`
}
