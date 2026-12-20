import { ExternalLinkIcon, NavigationIcon } from "lucide-react"

import { CallButton } from "@/shared/components/call-button"
import { fullAddress, mapsRouteUrl } from "@/shared/config/site"
import { cn } from "@/shared/lib/utils"
import { Button } from "@/shared/ui/button"

interface RouteHelpCardProps {
  className?: string
}

/** Stands in for the route video until the clinic films one: directions plus a phone line for the lost. */
export function RouteHelpCard({ className }: RouteHelpCardProps) {
  return (
    <aside
      aria-labelledby="route-help-title"
      className={cn(
        "flex flex-col justify-between gap-8 rounded-3xl border border-border bg-card p-6 md:p-8",
        className,
      )}
    >
      <div className="grid gap-4">
        <span className="grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground">
          <NavigationIcon aria-hidden="true" className="size-6" />
        </span>
        <div className="grid gap-1">
          <h3 id="route-help-title" className="text-sm font-medium text-muted-foreground">
            Прокласти маршрут
          </h3>
          <p className="font-heading text-2xl">{fullAddress}</p>
        </div>
        <p className="text-muted-foreground">
          Навігатор приведе до входу. Загубилися на місці — зателефонуйте, адміністратор підкаже
          дорогу.
        </p>
      </div>
      <div className="grid gap-3 sm:flex sm:flex-wrap">
        <Button asChild size="lg">
          <a href={mapsRouteUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLinkIcon aria-hidden="true" data-icon="inline-start" />
            Відкрити маршрут
            <span className="sr-only"> (Google Карти, нова вкладка)</span>
          </a>
        </Button>
        <CallButton />
      </div>
    </aside>
  )
}
