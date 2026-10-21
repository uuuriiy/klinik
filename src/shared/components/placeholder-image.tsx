import { CameraIcon } from "lucide-react"

import { cn } from "@/shared/lib/utils"

interface PlaceholderImageProps {
  /** What the real photo will show — visible to the client so the shot list is obvious. */
  label: string
  className?: string
  tone?: "sand" | "forest" | "sage"
}

const TONES = {
  sand: "bg-[radial-gradient(120%_90%_at_20%_10%,var(--color-background),var(--color-sand))] text-muted-foreground",
  forest:
    "bg-[radial-gradient(120%_90%_at_80%_0%,oklch(0.38_0.05_172),var(--color-forest))] text-forest-muted",
  sage: "bg-[radial-gradient(120%_90%_at_20%_100%,oklch(0.9_0.03_160),oklch(0.83_0.04_170))] text-accent-foreground",
} as const

/**
 * Stand-in for original photography (team, rooms, equipment) until the photoshoot.
 * Decorative: the caption is shown visually but hidden from assistive tech.
 */
export function PlaceholderImage({ label, className, tone = "sand" }: PlaceholderImageProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative isolate flex items-end overflow-hidden rounded-3xl p-5",
        "after:absolute after:inset-0 after:-z-10 after:bg-[repeating-linear-gradient(135deg,transparent_0_14px,color-mix(in_oklch,currentColor_6%,transparent)_14px_15px)]",
        TONES[tone],
        className,
      )}
    >
      <span className="flex items-center gap-2 text-xs font-medium tracking-wide">
        <CameraIcon className="size-4" />
        {label}
      </span>
    </div>
  )
}
