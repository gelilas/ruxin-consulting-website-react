'use client'

import { MapPin } from 'lucide-react'
import { useMemo, useState } from 'react'
import { osmTileGrid, TILE_SIZE, type Coordinates } from '@/lib/map'

type LocationMapProps = {
  /** null when the stored map URL has no readable coordinates. */
  coords: Coordinates | null
  /** Accessible description of the map. */
  label: string
  /** Shown instead of the map whenever it can't be drawn. */
  address: string
}

/** Dependency-free stand-in: always renders, whatever the visitor's network or extensions do. */
function AddressCard({ address }: { address: string }) {
  return (
    <div className="flex h-64 flex-col items-center justify-center gap-3 px-6 text-center md:h-80">
      <MapPin className="size-6 text-white/70" aria-hidden="true" />
      <p className="max-w-xs text-pretty text-sm leading-relaxed text-white/75">{address}</p>
    </div>
  )
}

/**
 * A static OpenStreetMap view made of tile images (see lib/map.ts for why this
 * replaced the iframe). Falls back to the address card if the tile holding the
 * pin cannot be loaded.
 */
export function LocationMap({ coords, label, address }: LocationMapProps) {
  const [failed, setFailed] = useState(false)
  const grid = useMemo(() => (coords ? osmTileGrid(coords) : null), [coords?.lat, coords?.lng])

  if (!grid || failed) return <AddressCard address={address} />

  return (
    <div role="img" aria-label={label} className="relative h-64 w-full overflow-hidden bg-white/10 md:h-80">
      {/* The grid is centred on the container, then shifted so the pin sits at the exact middle. */}
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          width: grid.cols * TILE_SIZE,
          height: grid.rows * TILE_SIZE,
          transform: `translate(${-grid.pinX}px, ${-grid.pinY}px)`,
        }}
      >
        {grid.tiles.map((tile) => (
          <img
            key={tile.key}
            src={tile.src}
            alt=""
            width={TILE_SIZE}
            height={TILE_SIZE}
            draggable={false}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute max-w-none select-none grayscale-[20%]"
            style={{ left: tile.col * TILE_SIZE, top: tile.row * TILE_SIZE }}
            onError={tile.isCenter ? () => setFailed(true) : undefined}
          />
        ))}
      </div>

      {/* The tip of the lucide pin is its bottom centre, so lift it by its full height. */}
      <MapPin
        className="absolute left-1/2 top-1/2 size-9 -translate-x-1/2 -translate-y-full fill-ruxin stroke-white drop-shadow-md"
        aria-hidden="true"
      />

      {/* Attribution is a condition of using OpenStreetMap's tiles. */}
      <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noreferrer"
        className="absolute bottom-0 right-0 bg-white/85 px-1.5 py-0.5 text-[10px] text-ink/70 hover:text-ink"
      >
        © OpenStreetMap contributors
      </a>
    </div>
  )
}
