import type { RegionSummary } from "./types"

/** Coordinate space of the body figure (viewBox units). The figure sits in the middle, labels in the gutters. */
export const BODY_MAP_VIEWBOX = { width: 400, height: 440 } as const

/** x where leader lines end and labels start, per side. */
export const BODY_MAP_LABEL_EDGE = { left: 112, right: 288 } as const

export type HotspotSide = "left" | "right"

export interface BodyHotspot {
  slug: string
  /** Dot position on the figure. */
  x: number
  y: number
  /** Which gutter the label sits in (viewer's side). Labels zig-zag so they never collide. */
  side: HotspotSide
  /** Label row; differs from `y` when two dots are close together. */
  labelY: number
}

/** Head-to-toe order: this is also the list order. */
export const BODY_HOTSPOTS: readonly BodyHotspot[] = [
  { slug: "shoulder", x: 160, y: 92, side: "left", labelY: 92 },
  { slug: "elbow-hand", x: 262, y: 262, side: "right", labelY: 292 },
  { slug: "pelvis", x: 200, y: 226, side: "left", labelY: 226 },
  { slug: "hip", x: 228, y: 244, side: "right", labelY: 210 },
  { slug: "knee", x: 183, y: 338, side: "left", labelY: 338 },
  { slug: "foot-ankle", x: 214, y: 410, side: "right", labelY: 410 },
]

export function findHotspot(slug: string): BodyHotspot | undefined {
  return BODY_HOTSPOTS.find((spot) => spot.slug === slug)
}

/**
 * Regions in head-to-toe order. Regions without a hotspot (added later in the CMS)
 * keep their CMS order and go last, so they never disappear from the list.
 */
export function sortRegionsForBodyMap<T extends Pick<RegionSummary, "slug">>(regions: T[]): T[] {
  const rank = (slug: string) => {
    const index = BODY_HOTSPOTS.findIndex((spot) => spot.slug === slug)
    return index === -1 ? BODY_HOTSPOTS.length : index
  }
  return regions
    .map((region, position) => ({ region, position }))
    .sort((a, b) => rank(a.region.slug) - rank(b.region.slug) || a.position - b.position)
    .map(({ region }) => region)
}
