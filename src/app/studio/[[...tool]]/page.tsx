import { NextStudio } from "next-sanity/studio"

import { isSanityConfigured } from "@/shared/cms/config"
import { studioConfig } from "@/studio/sanity.config"

export { metadata, viewport } from "next-sanity/studio"

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="mx-auto grid max-w-xl gap-2 p-8">
        <h1 className="text-2xl font-semibold">Sanity не підключено</h1>
        <p className="text-muted-foreground">
          Додайте <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> у <code>.env.local</code> і
          перезапустіть сервер.
        </p>
      </main>
    )
  }

  return <NextStudio config={studioConfig} />
}
