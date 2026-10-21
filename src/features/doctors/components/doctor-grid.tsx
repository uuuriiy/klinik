import { cn } from "@/shared/lib/utils"

import type { DoctorSummary } from "../model/types"
import { DoctorCard } from "./doctor-card"

interface DoctorGridProps {
  doctors: DoctorSummary[]
  /** Swipeable row on phones (one card + a peek of the next); grid from md. */
  layout?: "grid" | "carousel"
}

export function DoctorGrid({ doctors, layout = "grid" }: DoctorGridProps) {
  const carousel = layout === "carousel"

  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-12 lg:grid-cols-3 xl:grid-cols-4",
        carousel &&
          // `relative` so absolutely positioned descendants (sr-only text) are clipped too.
          "relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0",
      )}
    >
      {doctors.map((doctor) => (
        <li key={doctor.slug} className={cn(carousel && "w-[72%] shrink-0 snap-start md:w-auto")}>
          <DoctorCard doctor={doctor} />
        </li>
      ))}
    </ul>
  )
}
