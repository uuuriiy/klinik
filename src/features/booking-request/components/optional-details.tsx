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
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
        <span className="grid gap-0.5">
          <span className="font-medium">Уточнити лікаря, дату та час</span>
          <span className="text-sm text-muted-foreground">необов&apos;язково</span>
        </span>
        <ChevronDownIcon
          aria-hidden="true"
          className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="grid gap-5 border-t border-border p-4 md:grid-cols-2">{children}</div>
    </details>
  )
}
