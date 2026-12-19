import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"

import { cn } from "@/shared/lib/utils"

import { regionHref } from "../lib/routes"
import type { RegionSummary } from "../model/types"

interface BodyMapListProps {
  regions: RegionSummary[]
  active: string | null
  onActiveChange: (slug: string | null) => void
}

/** The accessible way into the body map: one link per region, synced with the figure. */
export function BodyMapList({ regions, active, onActiveChange }: BodyMapListProps) {
  return (
    <ul className="grid">
      {regions.map((region) => {
        const isActive = active === region.slug
        return (
          <li key={region.slug}>
            <Link
              href={regionHref(region.slug)}
              onMouseEnter={() => {
                onActiveChange(region.slug)
              }}
              onMouseLeave={() => {
                onActiveChange(null)
              }}
              onFocus={() => {
                onActiveChange(region.slug)
              }}
              onBlur={() => {
                onActiveChange(null)
              }}
              className={cn(
                "group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-t border-border py-5 transition-colors",
                isActive && "border-clay",
              )}
            >
              <span
                className={cn(
                  "font-heading text-2xl transition-colors",
                  isActive && "text-primary",
                )}
              >
                {region.title}
              </span>
              <ArrowRightIcon
                aria-hidden="true"
                className={cn(
                  "row-span-2 size-5 text-muted-foreground transition-transform",
                  isActive && "translate-x-1 text-primary",
                )}
              />
              <span className="text-muted-foreground">{region.summary}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
