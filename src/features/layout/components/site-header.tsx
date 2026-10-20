import { PhoneIcon } from "lucide-react"
import Link from "next/link"

import { siteConfig } from "@/shared/config/site"
import { Button } from "@/shared/ui/button"

import { MAIN_NAVIGATION } from "../model/navigation"
import { DesktopNav } from "./desktop-nav"
import { MobileNav } from "./mobile-nav"
import { SiteLogo } from "./site-logo"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-backdrop-filter:bg-background/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <SiteLogo />
        <DesktopNav items={MAIN_NAVIGATION} />
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" className="hidden md:inline-flex">
            <a href={siteConfig.phone.href}>
              <PhoneIcon aria-hidden="true" />
              {siteConfig.phone.display}
            </a>
          </Button>
          <Button asChild className="hidden md:inline-flex">
            <Link href={siteConfig.booking.href}>Записатися</Link>
          </Button>
          <MobileNav items={MAIN_NAVIGATION} />
        </div>
      </div>
    </header>
  )
}
