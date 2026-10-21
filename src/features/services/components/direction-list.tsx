import { ArrowLink } from "@/shared/components/arrow-link"

import { regionHref } from "../lib/routes"
import type { ServiceDirection } from "../model/types"

interface DirectionListProps {
  directions: ServiceDirection[]
}

/** Where the method is applied: one row per joint/area with its procedures. */
export function DirectionList({ directions }: DirectionListProps) {
  return (
    <ul className="grid">
      {directions.map((direction) => (
        <li
          key={direction.title}
          className="grid gap-4 border-t border-border py-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12"
        >
          <div className="grid content-start gap-3">
            <h3 className="text-2xl font-medium">{direction.title}</h3>
            <p className="text-muted-foreground">{direction.text}</p>
            {!!direction.regionSlug && (
              <ArrowLink href={regionHref(direction.regionSlug)}>Детальніше про ділянку</ArrowLink>
            )}
          </div>
          <ul className="flex flex-wrap content-start gap-2">
            {direction.procedures.map((procedure) => (
              <li key={procedure} className="rounded-full bg-sand px-4 py-2 text-sm">
                {procedure}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}
