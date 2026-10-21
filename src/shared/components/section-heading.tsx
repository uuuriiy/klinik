import type { ReactNode } from "react"

import { cn } from "@/shared/lib/utils"

import { Eyebrow } from "./eyebrow"

interface SectionHeadingProps {
  id?: string
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  /** Rendered at the end of the heading row (e.g. a "see all" link). */
  action?: ReactNode
  className?: string
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="grid max-w-3xl gap-4">
        {!!eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 id={id} className="text-3xl leading-tight font-medium tracking-tight md:text-5xl">
          {title}
        </h2>
        {!!description && (
          <p className="max-w-2xl text-lg text-muted-foreground in-[.dark-surface]:text-forest-muted">
            {description}
          </p>
        )}
      </div>
      {!!action && <div className="hidden md:block">{action}</div>}
    </div>
  )
}
