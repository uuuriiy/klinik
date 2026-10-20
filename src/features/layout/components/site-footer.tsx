import Link from "next/link"

import { siteConfig } from "@/shared/config/site"

import { MAIN_NAVIGATION } from "../model/navigation"

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3 md:px-6">
        <div className="grid content-start gap-2">
          <p className="font-heading text-lg font-bold">{siteConfig.name}</p>
          <p className="text-sm text-muted-foreground">{siteConfig.description}</p>
        </div>

        <nav aria-label="Меню у футері">
          <ul className="grid gap-2 text-sm">
            {MAIN_NAVIGATION.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="grid content-start gap-2 text-sm not-italic">
          <a href={siteConfig.phone.href} className="font-medium hover:underline">
            {siteConfig.phone.display}
          </a>
          <a href={`mailto:${siteConfig.email}`} className="hover:underline">
            {siteConfig.email}
          </a>
          <span>{siteConfig.address}</span>
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 text-muted-foreground">
            {siteConfig.workingHours.map(({ days, hours }) => (
              <div key={days} className="contents">
                <dt>{days}</dt>
                <dd>{hours}</dd>
              </div>
            ))}
          </dl>
        </address>
      </div>
      <p className="border-t px-4 py-4 text-center text-xs text-muted-foreground">
        © {siteConfig.name}. Усі права захищено.
      </p>
    </footer>
  )
}
