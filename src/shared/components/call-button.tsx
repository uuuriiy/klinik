import { PhoneIcon } from "lucide-react"
import type { ComponentProps } from "react"

import { siteConfig } from "@/shared/config/site"
import { Button } from "@/shared/ui/button"

type CallButtonProps = Omit<ComponentProps<typeof Button>, "asChild" | "children">

export function CallButton({ size = "lg", variant = "outline", ...props }: CallButtonProps) {
  return (
    <Button asChild size={size} variant={variant} {...props}>
      <a href={siteConfig.phone.href}>
        <PhoneIcon aria-hidden="true" data-icon="inline-start" />
        {siteConfig.phone.display}
      </a>
    </Button>
  )
}
