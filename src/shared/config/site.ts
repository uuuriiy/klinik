/**
 * Canonical origin for metadata, sitemaps and structured data.
 * NEXT_PUBLIC_SITE_URL wins; on Vercel it falls back to the production domain Vercel exposes.
 */
function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  const vercelHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL
  return vercelHost ? `https://${vercelHost}` : "http://localhost:3000"
}

// Placeholder clinic details — replace with the client's real data before launch.
export const siteConfig = {
  name: "Клініка",
  legalName: "Центр ортопедії, травматології та реабілітації",
  description: "Ортопедія, травматологія та реабілітація: консультації, операції, відновлення.",
  locale: "uk_UA",
  url: siteUrl(),
  phone: {
    display: "+38 (000) 000-00-00",
    href: "tel:+380000000000",
  },
  email: "info@example.com",
  messengers: [
    { label: "Telegram", href: "https://t.me/example" },
    { label: "Viber", href: "viber://chat?number=%2B380000000000" },
  ],
  booking: {
    /** Dedicated booking page — the target of global "Записатися" buttons. */
    href: "/booking",
    /** Anchor of the in-page booking section on home, service, doctor… pages. */
    sectionId: "booking",
  },
  address: {
    city: "м. Київ",
    street: "вул. Прикладна, 1",
    building: "Хірургічний корпус, 3 поверх",
    postalCode: "01001",
    mapsQuery: "Київ, вул. Прикладна, 1",
  },
  workingHours: [
    {
      days: "Пн–Пт",
      hours: "08:00–18:00",
      schemaDays: ["Mo", "Tu", "We", "Th", "Fr"],
      opens: "08:00",
      closes: "18:00",
    },
    { days: "Сб", hours: "09:00–15:00", schemaDays: ["Sa"], opens: "09:00", closes: "15:00" },
    { days: "Нд", hours: "вихідний", schemaDays: [], opens: null, closes: null },
  ],
} as const

export type SiteConfig = typeof siteConfig

export const fullAddress = `${siteConfig.address.city}, ${siteConfig.address.street}`

export const mapsRouteUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteConfig.address.mapsQuery)}`
