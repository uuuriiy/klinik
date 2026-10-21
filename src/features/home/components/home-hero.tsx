import { getRegions, RegionChips } from "@/features/services"
import { BookButton } from "@/shared/components/book-button"
import { CallButton } from "@/shared/components/call-button"
import { Container } from "@/shared/components/container"
import { Eyebrow } from "@/shared/components/eyebrow"
import { PlaceholderImage } from "@/shared/components/placeholder-image"
import { siteConfig } from "@/shared/config/site"

export async function HomeHero() {
  const regions = await getRegions()

  return (
    <section aria-labelledby="hero-title" className="overflow-hidden bg-sand/60">
      <Container className="grid gap-12 py-12 md:py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16 lg:py-24">
        <div className="grid content-start gap-8">
          <div className="grid gap-6">
            <Eyebrow>Ортопедія · Травматологія · Реабілітація</Eyebrow>
            <h1
              id="hero-title"
              className="text-5xl leading-[1.02] font-medium tracking-tight md:text-7xl"
            >
              Повернемо <em className="text-primary italic">свободу руху</em>
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground md:text-xl">
              Від точного діагнозу до повного відновлення — в одній клініці, з однією командою.
            </p>
          </div>

          <div className="grid gap-3">
            <p className="font-medium">Що вас турбує?</p>
            <RegionChips regions={regions} />
          </div>

          <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
            <BookButton href={`#${siteConfig.booking.sectionId}`} />
            <CallButton />
          </div>
        </div>

        <div className="relative">
          <PlaceholderImage
            label="Фото: лікар з пацієнтом"
            tone="sage"
            className="aspect-[4/3] w-full sm:aspect-[4/5] lg:aspect-[5/6]"
          />
          <div className="absolute -bottom-6 left-4 max-w-64 rounded-3xl bg-card p-5 shadow-lg ring-1 ring-border md:-left-8">
            <p className="font-heading text-3xl text-primary">1 день</p>
            <p className="text-sm text-muted-foreground">
              від консультації до діагнозу: огляд, УЗД і рентген в одному місці
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
