import type { Metadata, Viewport } from "next"
import { Literata, Onest } from "next/font/google"

import { siteConfig } from "@/shared/config/site"

import "./globals.css"

// Serif display (headings) over a sans body — both with full Ukrainian Cyrillic.
// Onest is a Ukrainian-designed typeface. Swap here when brand fonts are known.
const fontSans = Onest({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
})

const fontSerif = Literata({
  variable: "--font-serif",
  subsets: ["latin", "cyrillic"],
  axes: ["opsz"],
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.name, template: `%s — ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: { type: "website", locale: siteConfig.locale, siteName: siteConfig.name },
}

export const viewport: Viewport = {
  themeColor: "#faf8f3",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={`${fontSans.variable} ${fontSerif.variable} h-full antialiased`}>
      {/* Browser extensions (e.g. Grammarly) inject attributes on <body> before hydration. */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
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
