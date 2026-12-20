import type { TitledText } from "@/shared/types/content"

interface StepListProps {
  steps: TitledText[]
}

/** Numbered process steps: horizontal on desktop, vertical timeline on phones. */
export function StepList({ steps }: StepListProps) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-flow-col lg:grid-cols-none">
      {steps.map((step, index) => (
        <li
          key={step.title}
          // Two columns on tablets: an odd last step spans both, so no empty cell is left.
          className="grid content-start gap-3 bg-card p-6 md:p-8 md:max-lg:odd:last:col-span-2"
        >
          <span className="font-heading text-4xl text-primary/70 tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="text-xl font-medium">{step.title}</h3>
          <p className="text-muted-foreground">{step.text}</p>
        </li>
      ))}
    </ol>
  )
}
