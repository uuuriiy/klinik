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
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {sortRegionsForBodyMap(regions).map((region) => (
        <li key={region.slug}>
          <Link
            href={regionHref(region.slug)}
            className="inline-flex h-11 items-center rounded-full border border-foreground/15 bg-card px-5 font-medium transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            {region.shortTitle}
          </Link>
        </li>
      ))}
    </ul>
  )
}
