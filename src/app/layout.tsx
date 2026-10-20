import type { Metadata, Viewport } from "next"
import { Manrope } from "next/font/google"

import { siteConfig } from "@/shared/config/site"

import "./globals.css"

// Placeholder typeface (Cyrillic support) until the brand font is known.
const fontSans = Manrope({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.name, template: `%s — ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: { type: "website", locale: siteConfig.locale, siteName: siteConfig.name },
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={`${fontSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Перейти до вмісту
        </a>
        {children}
      </body>
    </html>
  )
}
