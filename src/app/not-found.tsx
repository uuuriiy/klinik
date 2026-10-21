import type { Metadata } from "next"

import { MobileActionBar, NotFoundView, SiteFooter, SiteHeader } from "@/features/layout"

export const metadata: Metadata = { title: "Сторінку не знайдено" }

// Rendered inside the root layout only, so it brings the site chrome itself.
export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col pb-20 md:pb-0">
      <SiteHeader />
      <main id="main" className="flex-1">
        <NotFoundView />
      </main>
      <SiteFooter />
      <MobileActionBar />
    </div>
  )
}
