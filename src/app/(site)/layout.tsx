import { MobileActionBar, SiteFooter, SiteHeader } from "@/features/layout"

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    // Bottom padding on phones keeps the fixed MobileActionBar from covering the footer.
    <div className="flex flex-1 flex-col pb-20 md:pb-0">
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <MobileActionBar />
    </div>
  )
}
