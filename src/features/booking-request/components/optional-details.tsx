import { ChevronDownIcon } from "lucide-react"
import type { ReactNode } from "react"

interface OptionalDetailsProps {
  /** Forced open when a field inside has an error. */
  forceOpen: boolean
  children: ReactNode
}

/** Native disclosure for optional fields — keeps the first-contact form to 3 fields. */
export function OptionalDetails({ forceOpen, children }: OptionalDetailsProps) {
  return (
    <details
      open={forceOpen ? true : undefined}
      className="group rounded-2xl border border-border md:col-span-2"
    >
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-medium [&::-webkit-details-marker]:hidden">
        Уточнити лікаря, дату та час
        <span className="flex items-center gap-2 text-sm font-normal text-muted-foreground">
          необов&apos;язково
          <ChevronDownIcon
            aria-hidden="true"
            className="size-4 transition-transform group-open:rotate-180"
          />
        </span>
      </summary>
      <div className="grid gap-5 border-t border-border p-4 md:grid-cols-2">{children}</div>
    </details>
  )
}
