import type { EducationEntry } from "../model/types"

interface EducationTimelineProps {
  entries: EducationEntry[]
}

export function EducationTimeline({ entries }: EducationTimelineProps) {
  return (
    <ol className="grid gap-0">
      {entries.map((entry) => (
        <li
          key={`${entry.year}-${entry.title}`}
          className="grid gap-1 border-t border-foreground/10 py-5 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-8"
        >
          <span className="font-heading text-2xl text-primary tabular-nums">{entry.year}</span>
          <div className="grid gap-1">
            <p className="text-lg font-medium">{entry.title}</p>
            <p className="text-muted-foreground">{entry.place}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
