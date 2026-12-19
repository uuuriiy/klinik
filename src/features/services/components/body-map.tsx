"use client"

import { useState } from "react"

import { sortRegionsForBodyMap } from "../model/body-map-hotspots"
import type { RegionSummary } from "../model/types"
import { BodyFigure } from "./body-figure"
import { BodyMapList } from "./body-map-list"

interface BodyMapProps {
  regions: RegionSummary[]
}

/** Labelled figure + region list, head to toe; hovering either highlights both. */
export function BodyMap({ regions }: BodyMapProps) {
  const [active, setActive] = useState<string | null>(null)
  const ordered = sortRegionsForBodyMap(regions)

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
      <BodyFigure regions={ordered} active={active} onActiveChange={setActive} />
      <BodyMapList regions={ordered} active={active} onActiveChange={setActive} />
    </div>
  )
}
