import Link from "next/link"

import { getRegions, RegionChips } from "@/features/services"
import { BookButton } from "@/shared/components/book-button"
import { Container } from "@/shared/components/container"
import { Eyebrow } from "@/shared/components/eyebrow"

/** 404 — offers the same "Що вас турбує?" shortcuts as the home page. */
export async function NotFoundView() {
  const regions = await getRegions()

  return (
    <section className="bg-sand/60">
      <Container className="grid max-w-4xl gap-8 py-20 md:py-32">
        <Eyebrow>Помилка 404</Eyebrow>
        <h1 className="text-5xl leading-tight font-medium tracking-tight md:text-7xl">
          Сторінку не знайдено
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Можливо, її перемістили або в посиланні помилка. Почніть із головної або оберіть, що вас
          турбує:
        </p>
        <RegionChips regions={regions} />
        <div className="flex flex-col flex-wrap gap-3 sm:flex-row sm:items-center">
          <BookButton />
          <Link href="/" className="font-medium text-primary underline-offset-4 hover:underline">
            На головну
          </Link>
        </div>
      </Container>
    </section>
  )
}
