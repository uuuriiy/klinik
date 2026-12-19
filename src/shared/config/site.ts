/**
 * Canonical origin for metadata, sitemaps and structured data.
 * NEXT_PUBLIC_SITE_URL wins; on Vercel it falls back to the production domain Vercel exposes.
 */
function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  const vercelHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL
  return vercelHost ? `https://${vercelHost}` : "http://localhost:3000"
}

interface WorkingHoursEntry {
  days: string
  hours: string
  /** schema.org day codes, e.g. ["Mo", "Tu"]. */
  schemaDays: readonly string[]
  opens: string | null
  closes: string | null
}

export interface SiteConfig {
  name: string
  tagline: string
  legalName: string
  description: string
  locale: string
  url: string
  phone: { display: string; href: string }
  /** null until the clinic's mailbox exists — UI hides the email rows. */
  email: string | null
  messengers: readonly { label: string; href: string }[]
  /** Public profiles for structured data (schema.org sameAs). */
  socialProfiles: readonly string[]
  booking: { href: string; sectionId: string }
  /** Shown in place of opening hours while the clinic has not published a schedule. */
  appointmentNote: string
  address: {
    city: string
    street: string
    building: string | null
    postalCode: string | null
    mapsQuery: string
  }
  /** Empty until the clinic sends its schedule — UI shows `appointmentNote` instead. */
  workingHours: readonly WorkingHoursEntry[]
}

// Clinic details as published on the clinic's current site (orthotrauma.clh, Lviv).
// Still pending from the clinic: email, schedule, postal code, legal (КНП) name.
export const siteConfig: SiteConfig = {
  name: "orthotrauma.clh",
  tagline: "Центр ортопедії та травматології",
  legalName: "orthotrauma.clh — Центр ортопедії та травматології",
  description:
    "Ортопедія, травматологія та реабілітація у Львові: консультації, операції, відновлення.",
  locale: "uk_UA",
  url: siteUrl(),
  phone: {
    display: "+38 (097) 705-84-82",
    href: "tel:+380977058482",
  },
  email: null,
  messengers: [
    { label: "Instagram", href: "https://ig.me/m/ortotrauma.clh" },
    { label: "Messenger", href: "https://m.me/61595303831777" },
  ],
  socialProfiles: [
    "https://www.instagram.com/ortotrauma.clh/",
    "https://www.facebook.com/profile.php?id=61595303831777",
  ],
  booking: {
    /** Dedicated booking page — the target of global "Записатися" buttons. */
    href: "/booking",
    /** Anchor of the in-page booking section on home, service, doctor… pages. */
    sectionId: "booking",
  },
  appointmentNote: "Прийом за е-направленням і записом",
  address: {
    city: "м. Львів",
    street: "вул. Зелена, 477",
    building: null,
    postalCode: null,
    mapsQuery: "Львів, вул. Зелена, 477",
  },
  workingHours: [],
}

export const fullAddress = `${siteConfig.address.city}, ${siteConfig.address.street}`

export const mapsRouteUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteConfig.address.mapsQuery)}`
