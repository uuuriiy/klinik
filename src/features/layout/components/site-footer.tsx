import Image from "next/image"
import Link from "next/link"

import { fullAddress, siteConfig } from "@/shared/config/site"

import { getNavigation } from "../api/get-navigation"
import logo from "../assets/logo.png"

const PATIENT_LINKS = [
  { label: "Запис на прийом", href: siteConfig.booking.href },
  { label: "Команда", href: "/team" },
  { label: "Новини", href: "/news" },
  { label: "Контакти", href: "/contacts" },
  { label: "Політика конфіденційності", href: "/privacy" },
]

export async function SiteFooter() {
  const navigation = await getNavigation()
  const methods = navigation[0]?.groups?.[0]?.links ?? []

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 md:px-8 lg:grid-cols-[2fr_1fr_1fr_1.5fr]">
        <div className="grid content-start gap-4">
          <p className="flex items-center gap-4">
            <Image src={logo} alt="" width={64} height={64} className="size-16 shrink-0" />
            <span className="grid">
              <span className="font-heading text-3xl">{siteConfig.name}</span>
              <span className="text-sm text-muted-foreground">{siteConfig.tagline}</span>
            </span>
          </p>
          <p className="max-w-sm text-muted-foreground">{siteConfig.description}</p>
          <ul className="flex gap-4">
            {siteConfig.messengers.map((messenger) => (
              <li key={messenger.label}>
                <a href={messenger.href} className="font-medium text-primary hover:underline">
                  {messenger.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Послуги">
          <p className="mb-4 text-sm font-semibold">Послуги</p>
          <ul className="grid gap-2.5 text-muted-foreground">
            {methods.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Пацієнтам">
          <p className="mb-4 text-sm font-semibold">Пацієнтам</p>
          <ul className="grid gap-2.5 text-muted-foreground">
            {PATIENT_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="grid content-start gap-2.5 not-italic">
          <p className="mb-1.5 text-sm font-semibold">Контакти</p>
          <a href={siteConfig.phone.href} className="font-heading text-2xl hover:text-primary">
            {siteConfig.phone.display}
          </a>
          {!!siteConfig.email && (
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-muted-foreground hover:text-foreground"
            >
              {siteConfig.email}
            </a>
          )}
          <span className="text-muted-foreground">
            {[fullAddress, siteConfig.address.building].filter(Boolean).join(", ")}
          </span>
          {siteConfig.workingHours.length > 0 ? (
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
              {siteConfig.workingHours.map(({ days, hours }) => (
                <div key={days} className="contents">
                  <dt className="text-muted-foreground">{days}</dt>
                  <dd>{hours}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <span className="mt-2 text-sm">{siteConfig.appointmentNote}</span>
          )}
        </address>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-muted-foreground md:px-8">
          © {siteConfig.legalName}. Інформація на сайті не замінює консультацію лікаря.
        </p>
      </div>
    </footer>
  )
}
