import { BookButton } from "@/shared/components/book-button"
import { siteConfig } from "@/shared/config/site"

import { getNavigation } from "../api/get-navigation"
import { DesktopNav } from "./desktop-nav"
import { MobileNav } from "./mobile-nav"
import { SiteLogo } from "./site-logo"
import { UtilityBar } from "./utility-bar"

export async function SiteHeader() {
  const navigation = await getNavigation()

  return (
    <>
      <UtilityBar />
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur supports-backdrop-filter:bg-background/80">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
          <SiteLogo />
          <DesktopNav items={navigation} />
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.phone.href}
              className="hidden font-medium tabular-nums hover:text-primary xl:inline"
            >
              {siteConfig.phone.display}
            </a>
            <BookButton size="default" className="hidden md:inline-flex">
              Записатися
            </BookButton>
            <MobileNav items={navigation} />
          </div>
        </div>
      </header>
    </>
  )
}
