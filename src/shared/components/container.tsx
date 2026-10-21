import type { ComponentProps } from "react"

import { cn } from "@/shared/lib/utils"

/** Page-width wrapper with the site's side gutters. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 md:px-8", className)} {...props} />
}
