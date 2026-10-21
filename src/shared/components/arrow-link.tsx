import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"
import type { ComponentProps } from "react"

import { cn } from "@/shared/lib/utils"

/** Text link with a trailing arrow ("Усі лікарі →"). */
export function ArrowLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "group inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline in-[.dark-surface]:text-forest-foreground",
        className,
      )}
      {...props}
    >
      {children}
      <ArrowRightIcon
        aria-hidden="true"
        className="size-4 transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  )
}
