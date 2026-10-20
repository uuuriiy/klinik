import Link from "next/link"

import { siteConfig } from "@/shared/config/site"
import { Button } from "@/shared/ui/button"

// Placeholder hero — final copy and visuals come with the design.
export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-gradient-to-b from-primary/10 to-transparent"
    >
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:px-6 md:py-24 lg:py-32">
        <h1
          id="hero-title"
          className="max-w-3xl font-heading text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl"
        >
          Повернемо свободу руху
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">{siteConfig.description}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href={siteConfig.booking.href}>Записатися на прийом</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={siteConfig.phone.href}>{siteConfig.phone.display}</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
