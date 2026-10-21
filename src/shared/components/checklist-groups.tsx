import { CheckIcon } from "lucide-react"

import type { ChecklistGroup } from "@/shared/types/content"

interface ChecklistGroupsProps {
  groups: ChecklistGroup[]
}

/** Side-by-side checklists (preparation, what to bring…). */
export function ChecklistGroups({ groups }: ChecklistGroupsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {groups.map((group) => (
        <div key={group.title} className="rounded-3xl bg-card p-6 ring-1 ring-border md:p-7">
          <h3 className="mb-4 text-xl font-medium">{group.title}</h3>
          <ul className="grid gap-3">
            {group.items.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
