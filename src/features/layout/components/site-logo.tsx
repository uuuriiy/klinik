import Link from "next/link"

import { siteConfig } from "@/shared/config/site"

// Placeholder mark until the client's logo files arrive.
export function SiteLogo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 font-heading text-lg font-bold tracking-tight"
    >
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"
      >
        +
      </span>
      {siteConfig.name}
    </Link>
  )
}
