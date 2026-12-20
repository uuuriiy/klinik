import Link from "next/link"

import { cn } from "@/shared/lib/utils"

import { regionHref } from "../lib/routes"
import { sortRegionsForBodyMap } from "../model/body-map-hotspots"
import type { RegionSummary } from "../model/types"

interface RegionChipsProps {
  regions: RegionSummary[]
  className?: string
}

/** "Що вас турбує?" — one tap from the hero to the right body region. */
export function RegionChips({ regions, className }: RegionChipsProps) {
  return (
    <ul className={cn("grid grid-cols-2 gap-2 sm:flex sm:flex-wrap", className)}>
      {sortRegionsForBodyMap(regions).map((region) => (
        <li key={region.slug} className="grid">
          <Link
            href={regionHref(region.slug)}
            className="flex min-h-11 items-center justify-center rounded-full border border-foreground/15 bg-card px-3 py-2 text-center leading-tight font-medium transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground sm:px-5"
          >
            {region.shortTitle}
          </Link>
        </li>
      ))}
    </ul>
  )
}
