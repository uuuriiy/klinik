import { BookButton } from "./book-button"
import { CallButton } from "./call-button"
import { Section } from "./section"

interface CtaBandProps {
  title?: string
  text?: string
  bookHref?: string
}

/** The page's dark band: a short nudge to book or call. */
export function CtaBand({
  title = "Не впевнені, з чого почати?",
  text = "Запишіться на консультацію ортопеда — лікар огляне, пояснить діагноз і запропонує план лікування.",
  bookHref,
}: CtaBandProps) {
  return (
    <Section tone="forest" spacing="compact" aria-labelledby="cta-band-title">
      <div className="flex flex-col gap-8 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid max-w-2xl gap-3">
          <h2 id="cta-band-title" className="text-3xl font-medium tracking-tight md:text-4xl">
            {title}
          </h2>
          <p className="text-lg text-forest-muted">{text}</p>
        </div>
        <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
          <BookButton
            href={bookHref}
            className="bg-forest-foreground text-forest hover:bg-forest-foreground/90"
          />
          <CallButton className="border-forest-foreground/30 bg-transparent text-forest-foreground hover:bg-forest-foreground/10 hover:text-forest-foreground" />
        </div>
      </div>
    </Section>
  )
}
