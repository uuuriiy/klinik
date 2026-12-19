import { describe, expect, it } from "vitest"

import { BODY_HOTSPOTS, findHotspot, sortRegionsForBodyMap } from "./body-map-hotspots"

const slugs = (regions: { slug: string }[]) => regions.map((region) => region.slug)

describe("sortRegionsForBodyMap", () => {
  it("orders regions head to toe", () => {
    const regions = ["knee", "shoulder", "hip", "foot-ankle", "elbow-hand", "pelvis"].map(
      (slug) => ({ slug }),
    )

    expect(slugs(sortRegionsForBodyMap(regions))).toEqual([
      "shoulder",
      "elbow-hand",
      "pelvis",
      "hip",
      "knee",
      "foot-ankle",
    ])
  })

  it("keeps regions without a hotspot, last and in CMS order", () => {
    const regions = [{ slug: "spine" }, { slug: "knee" }, { slug: "neck" }, { slug: "shoulder" }]

    expect(slugs(sortRegionsForBodyMap(regions))).toEqual(["shoulder", "knee", "spine", "neck"])
  })

  it("does not mutate the input", () => {
    const regions = [{ slug: "knee" }, { slug: "shoulder" }]
    sortRegionsForBodyMap(regions)

    expect(slugs(regions)).toEqual(["knee", "shoulder"])
  })
})

describe("BODY_HOTSPOTS", () => {
  it("keeps labels on the same side at least 60 units apart so they never overlap", () => {
    for (const side of ["left", "right"] as const) {
      const rows = BODY_HOTSPOTS.filter((spot) => spot.side === side)
        .map((spot) => spot.labelY)
        .sort((a, b) => a - b)
      const gaps = rows.slice(1).map((y, i) => y - (rows[i] ?? 0))
      for (const gap of gaps) expect(gap).toBeGreaterThanOrEqual(60)
    }
  })

  it("finds a hotspot by slug", () => {
    expect(findHotspot("knee")?.side).toBe("left")
    expect(findHotspot("spine")).toBeUndefined()
  })
})
