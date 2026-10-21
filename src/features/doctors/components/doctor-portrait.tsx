import Image from "next/image"

import { cn } from "@/shared/lib/utils"

import type { DoctorPhoto } from "../model/types"

interface DoctorPortraitProps {
  name: string
  badge?: string
  photo?: DoctorPhoto | null
  /** `sizes` hint for the responsive image. */
  sizes?: string
  priority?: boolean
  className?: string
}

/** Doctor photo (from Sanity) or a monogram placeholder until the team photoshoot. */
export function DoctorPortrait({
  name,
  badge,
  photo,
  sizes = "(min-width: 1024px) 25vw, 50vw",
  priority = false,
  className,
}: DoctorPortraitProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)

  return (
    <div
      className={cn(
        "relative isolate grid aspect-[4/5] place-items-center overflow-hidden rounded-3xl bg-[radial-gradient(120%_80%_at_30%_0%,oklch(0.93_0.03_165),var(--color-sand))]",
        className,
      )}
    >
      {photo ? (
        <Image
          src={photo.url}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <span aria-hidden="true" className="font-heading text-5xl text-primary/30 md:text-7xl">
          {initials}
        </span>
      )}
      {!!badge && (
        <span className="absolute top-4 left-4 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">
          {badge}
        </span>
      )}
    </div>
  )
}
