import { CalendarCheckIcon } from "lucide-react"
import Link from "next/link"
import type { ComponentProps } from "react"

import { siteConfig } from "@/shared/config/site"
import { Button } from "@/shared/ui/button"

type BookButtonProps = Omit<ComponentProps<typeof Button>, "asChild" | "children"> & {
  /** `#booking` on pages with an inline booking section; the booking page otherwise. */
  href?: string
  children?: string
}

export function BookButton({
  href = siteConfig.booking.href,
  children = "Записатися на прийом",
  size = "lg",
  ...props
}: BookButtonProps) {
  return (
    <Button asChild size={size} {...props}>
      <Link href={href}>
        <CalendarCheckIcon aria-hidden="true" data-icon="inline-start" />
        {children}
      </Link>
    </Button>
  )
}
