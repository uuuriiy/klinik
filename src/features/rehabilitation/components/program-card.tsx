import { ArrowUpRightIcon } from "lucide-react"
import Link from "next/link"

import { programHref } from "../lib/routes"
import type { ProgramSummary } from "../model/types"

interface ProgramCardProps {
  program: ProgramSummary
}

export function ProgramCard({ program }: ProgramCardProps) {
  return (
    <Link
      href={programHref(program.slug)}
      className="group flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary/40 md:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-medium group-hover:text-primary">{program.title}</h3>
        <ArrowUpRightIcon
          aria-hidden="true"
          className="size-5 shrink-0 text-primary opacity-60 group-hover:opacity-100"
        />
      </div>
      <p className="text-muted-foreground">{program.summary}</p>
    </Link>
  )
}
