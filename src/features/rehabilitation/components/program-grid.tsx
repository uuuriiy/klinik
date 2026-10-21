import type { ProgramSummary } from "../model/types"
import { ProgramCard } from "./program-card"

interface ProgramGridProps {
  programs: ProgramSummary[]
}

export function ProgramGrid({ programs }: ProgramGridProps) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {programs.map((program) => (
        <li key={program.slug}>
          <ProgramCard program={program} />
        </li>
      ))}
    </ul>
  )
}
