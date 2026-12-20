import { CheckIcon, PhoneIcon } from "lucide-react"
import Link from "next/link"

import { serviceHref, ServiceIcon, type ServiceSummary } from "@/features/services"
import { BookButton } from "@/shared/components/book-button"
import { siteConfig } from "@/shared/config/site"
import { cn } from "@/shared/lib/utils"
import { Button } from "@/shared/ui/button"

import { CONSULTATION_POINTS } from "../model/home-content"

interface HomeConsultationCardProps {
  service: ServiceSummary
  className?: string
}

/** The large bento tile: the first step to treatment, with booking right in the card. */
export function HomeConsultationCard({ service, className }: HomeConsultationCardProps) {
  return (
    <article
      aria-labelledby="home-consultation-title"
      className={cn(
        "flex flex-col justify-between gap-10 rounded-3xl bg-primary p-6 text-primary-foreground md:p-8",
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <span className="grid size-12 place-items-center rounded-2xl bg-primary-foreground/15">
          <ServiceIcon name={service.icon} className="size-6" />
        </span>
        <p className="text-sm font-medium tracking-wide text-primary-foreground/80 uppercase">
          Почніть з консультації
        </p>
      </div>

      <div className="grid gap-6">
        <h3 id="home-consultation-title" className="text-2xl font-medium md:text-3xl lg:text-4xl">
          <Link
            href={serviceHref(service.slug)}
            className="underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
          >
            {service.title}
          </Link>
        </h3>

        <ul className="grid divide-y divide-primary-foreground/15 border-y border-primary-foreground/15">
          {CONSULTATION_POINTS.map((point) => (
            <li key={point} className="flex items-start gap-3 py-3 md:py-4 md:text-lg">
              <CheckIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 opacity-80 md:mt-1" />
              {point}
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <BookButton variant="secondary">Записатися</BookButton>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <a href={siteConfig.phone.href}>
              <PhoneIcon aria-hidden="true" data-icon="inline-start" />
              {siteConfig.phone.display}
            </a>
          </Button>
        </div>
      </div>
    </article>
  )
}
