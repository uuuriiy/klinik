import type { Fact } from "@/shared/types/content"

interface FactListProps {
  facts: Fact[]
}

/** Key facts card (duration, anesthesia, hospital stay…). */
export function FactList({ facts }: FactListProps) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
      {facts.map((fact) => (
        <div key={fact.label} className="grid gap-1 bg-card p-5">
          <dt className="text-sm text-muted-foreground">{fact.label}</dt>
          <dd className="font-heading text-xl">{fact.value}</dd>
        </div>
      ))}
    </dl>
  )
}
