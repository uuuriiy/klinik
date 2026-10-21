import type { ReactNode } from "react"

import type { LinkItem } from "@/shared/types/content"

import { Breadcrumbs } from "./breadcrumbs"
import { Container } from "./container"
import { Eyebrow } from "./eyebrow"

interface PageHeroProps {
  breadcrumbs: LinkItem[]
  eyebrow?: string
  title: string
  lead?: string
  /** Buttons under the lead. */
  actions?: ReactNode
  /** Right column on desktop (image, facts card…). */
  aside?: ReactNode
  /** Extra content under the actions (chips, facts). */
  children?: ReactNode
}

/** Top of every inner page: breadcrumbs, H1, lead and primary actions. */
export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  lead,
  actions,
  aside,
  children,
}: PageHeroProps) {
  return (
    <header className="border-b border-border/70 bg-sand/60">
      <Container className="grid gap-10 py-10 md:py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
        <div className="grid content-start gap-6">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid gap-5">
            {!!eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h1 className="text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">
              {title}
            </h1>
            {!!lead && <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">{lead}</p>}
          </div>
          {!!actions && <div className="flex flex-col flex-wrap gap-3 sm:flex-row">{actions}</div>}
          {children}
        </div>
        {aside}
      </Container>
    </header>
  )
}
