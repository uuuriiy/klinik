// Placeholder clinic details — replace with the client's real data before launch.
export const siteConfig = {
  name: "Клініка",
  description: "Ортопедія, травматологія та реабілітація: консультації, операції, відновлення.",
  locale: "uk_UA",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: {
    display: "+38 (000) 000-00-00",
    href: "tel:+380000000000",
  },
  email: "info@example.com",
  // Anchor of the booking form on the home page; used by every "Записатися" button.
  booking: { sectionId: "booking", href: "/#booking" },
  address: "м. Київ, вул. Прикладна, 1",
  workingHours: [
    { days: "Пн–Пт", hours: "08:00–18:00" },
    { days: "Сб", hours: "09:00–15:00" },
    { days: "Нд", hours: "вихідний" },
  ],
} as const

export type SiteConfig = typeof siteConfig
