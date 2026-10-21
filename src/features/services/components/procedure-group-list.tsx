import { ArrowLink } from "@/shared/components/arrow-link"

import { serviceHref } from "../lib/routes"
import type { ProcedureGroup } from "../model/types"

interface ProcedureGroupListProps {
  groups: ProcedureGroup[]
}

export function ProcedureGroupList({ groups }: ProcedureGroupListProps) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {groups.map((group) => (
        <li
          key={group.title}
          className="grid content-start gap-4 rounded-3xl border border-border bg-card p-6 md:p-8"
        >
          <div className="grid gap-2">
            <h3 className="text-2xl font-medium">{group.title}</h3>
            <p className="text-muted-foreground">{group.text}</p>
          </div>
          <ul className="grid gap-2 border-t border-border pt-4">
            {group.procedures.map((procedure) => (
              <li key={procedure} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2.5 size-1.5 shrink-0 rounded-full bg-clay"
                />
                {procedure}
              </li>
            ))}
          </ul>
          {!!group.serviceSlug && (
            <ArrowLink href={serviceHref(group.serviceSlug)} className="mt-auto">
              Про метод лікування
            </ArrowLink>
          )}
        </li>
      ))}
    </ul>
  )
}
