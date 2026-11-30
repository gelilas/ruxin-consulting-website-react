/**
 * Google retired the unauthenticated `?output=embed` iframe trick: every
 * variant of it now returns 404 with `X-Frame-Options: SAMEORIGIN`. The
 * OpenStreetMap iframe that replaced it was then cancelled client-side
 * (net::ERR_BLOCKED_BY_CLIENT) for visitors running privacy extensions, and a
 * blocked iframe can't be detected reliably — Chrome renders its own error page
 * inside the frame and still fires `load`.
 *
 * So the map is drawn from plain OpenStreetMap tile *images* instead. They need
 * no key, no iframe and no script, and a failed tile fires a normal <img>
 * `error` event we can react to.
 *
 * The CMS keeps storing a normal Google Maps URL in `company.mapEmbedUrl`: it
 * is still correct for the "Open in Google Maps" link-out (direct navigation was
 * never affected) and it is where we read the coordinates from.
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

export const TILE_SIZE = 256

export type MapTile = {
  key: string
  src: string
  col: number
  row: number
  /** The tile that contains the pin. If this one fails the map is useless. */
  isCenter: boolean
}

export type TileGrid = {
  tiles: MapTile[]
  cols: number
  rows: number
  /** Pin position in pixels, measured from the grid's top-left corner. */
  pinX: number
  pinY: number
}

/**
 * Lays out a cols x rows block of slippy-map tiles with the pin inside the
 * middle tile. 5 x 3 covers the widest the map box gets (~860px) and its
 * 320px height with room to spare.
 */
export function osmTileGrid({ lat, lng }: Coordinates, zoom = 17, cols = 5, rows = 3): TileGrid {
  const n = 2 ** zoom
  const latRad = (lat * Math.PI) / 180
  const xTile = ((lng + 180) / 360) * n
  const yTile = ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n

  const x0 = Math.floor(xTile) - Math.floor(cols / 2)
  const y0 = Math.floor(yTile) - Math.floor(rows / 2)

  const tiles: MapTile[] = []
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const y = y0 + row
      if (y < 0 || y >= n) continue
      const x = (((x0 + col) % n) + n) % n
      tiles.push({
        key: `${zoom}/${x}/${y}`,
        src: `https://tile.openstreetmap.org/${zoom}/${x}/${y}.png`,
        col,
        row,
        isCenter: col === Math.floor(cols / 2) && row === Math.floor(rows / 2),
      })
    }
  }

  return {
    tiles,
    cols,
    rows,
    pinX: (xTile - x0) * TILE_SIZE,
    pinY: (yTile - y0) * TILE_SIZE,
  }
}
