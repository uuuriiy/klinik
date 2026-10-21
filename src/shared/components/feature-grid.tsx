import type { TitledText } from "@/shared/types/content"

interface FeatureGridProps {
  items: TitledText[]
}

/** Cards with a title and a short text — benefits, indications, conditions. */
export function FeatureGrid({ items }: FeatureGridProps) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li
          key={item.title}
          className="grid content-start gap-3 rounded-3xl border border-border bg-card p-6 md:p-7"
        >
          <span aria-hidden="true" className="h-1 w-8 rounded-full bg-clay" />
          <h3 className="text-xl font-medium">{item.title}</h3>
          <p className="text-muted-foreground">{item.text}</p>
        </li>
      ))}
    </ul>
  )
}
