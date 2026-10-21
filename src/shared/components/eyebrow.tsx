import type { ComponentProps } from "react"

import { cn } from "@/shared/lib/utils"

/** Small uppercase label above headings. */
export function Eyebrow({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-primary uppercase in-[.dark-surface]:text-forest-muted",
        "before:h-px before:w-6 before:bg-current",
        className,
      )}
      {...props}
    />
  )
}
