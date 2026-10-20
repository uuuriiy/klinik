import { CalendarCheckIcon, PhoneIcon } from "lucide-react"
import Link from "next/link"

import { siteConfig } from "@/shared/config/site"
import { Button } from "@/shared/ui/button"

/** Sticky call/book bar on phones; hidden from md (the header shows both actions there). */
export function MobileActionBar() {
  return (
    <div
      data-testid="mobile-action-bar"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t bg-background/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden"
    >
      <Button asChild size="lg" variant="outline">
        <a href={siteConfig.phone.href}>
          <PhoneIcon aria-hidden="true" />
          Зателефонувати
        </a>
      </Button>
      <Button asChild size="lg">
        <Link href={siteConfig.booking.href}>
          <CalendarCheckIcon aria-hidden="true" />
          Записатися
        </Link>
      </Button>
    </div>
  )
}
