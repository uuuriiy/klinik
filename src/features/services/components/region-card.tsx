import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"

import { regionHref } from "../lib/routes"
import type { RegionSummary } from "../model/types"

interface RegionCardProps {
  region: RegionSummary
}

export function RegionCard({ region }: RegionCardProps) {
  return (
    <Link
      href={regionHref(region.slug)}
      className="group grid gap-3 border-t border-border py-6 transition-colors hover:border-primary md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_auto] md:items-baseline md:gap-8"
    >
      <h3 className="text-2xl font-medium group-hover:text-primary">{region.title}</h3>
      <p className="text-muted-foreground">{region.summary}</p>
      <ArrowRightIcon
        aria-hidden="true"
        className="hidden size-5 text-primary transition-transform group-hover:translate-x-1 md:block"
      />
    </Link>
  )
}
