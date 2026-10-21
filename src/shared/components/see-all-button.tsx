import Link from "next/link"

import { Button } from "@/shared/ui/button"

interface SeeAllButtonProps {
  href: string
  children: string
}

/** Phone-only, full-width "see all" under a teaser grid (desktop uses the heading link). */
export function SeeAllButton({ href, children }: SeeAllButtonProps) {
  return (
    <Button asChild variant="outline" size="lg" className="mt-8 w-full md:hidden">
      <Link href={href}>{children}</Link>
    </Button>
  )
}
