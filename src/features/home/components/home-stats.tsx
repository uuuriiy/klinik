import { Section } from "@/shared/components/section"

import { HOME_STATS } from "../model/home-content"

/** The page's dark band: key numbers. */
export function HomeStats() {
  return (
    <Section tone="forest" spacing="compact" aria-label="Центр у цифрах">
      <dl className="grid grid-cols-2 gap-8 py-4 lg:grid-cols-4">
        {HOME_STATS.map((stat) => (
          <div key={stat.label} className="grid gap-1">
            <dt className="order-2 text-forest-muted">{stat.label}</dt>
            <dd className="order-1 font-heading text-4xl md:text-5xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
