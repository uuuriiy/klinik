import type { ReactNode } from "react"

interface DetailRowProps {
  icon: ReactNode
  title: string
  children: ReactNode
}

export function DetailRow({ icon, title, children }: DetailRowProps) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-t border-border py-6">
      <span className="grid size-11 place-items-center rounded-2xl bg-accent text-accent-foreground">
        {icon}
      </span>
      <div className="grid gap-1">
        <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
        {children}
      </div>
    </div>
  )
}
