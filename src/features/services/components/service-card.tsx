import { ArrowUpRightIcon } from "lucide-react"
import Link from "next/link"

import { cn } from "@/shared/lib/utils"

import { serviceHref } from "../lib/routes"
import type { ServiceSummary } from "../model/types"
import { ServiceIcon } from "./service-icon"

interface ServiceCardProps {
  service: ServiceSummary
  /** Larger tile for the first card of a bento grid. */
  featured?: boolean
  className?: string
}

export function ServiceCard({ service, featured = false, className }: ServiceCardProps) {
  return (
    <Link
      href={serviceHref(service.slug)}
      className={cn(
        "group relative flex flex-col justify-between gap-10 rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary/40 hover:bg-accent/40 md:p-8",
        featured &&
          "bg-primary text-primary-foreground hover:border-transparent hover:bg-primary/95",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={cn(
            "grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground",
            featured && "bg-primary-foreground/15 text-primary-foreground",
          )}
        >
          <ServiceIcon name={service.icon} className="size-6" />
        </span>
        <ArrowUpRightIcon
          aria-hidden="true"
          className="size-5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
        />
      </div>
      <div className="grid gap-2">
        <h3 className={cn("text-2xl font-medium", featured && "md:text-3xl")}>{service.title}</h3>
        <p className={cn("text-muted-foreground", featured && "text-primary-foreground/80")}>
          {service.summary}
        </p>
        {!!service.highlight && (
          <p
            className={cn(
              "mt-2 w-fit rounded-xl bg-sand px-3 py-1 text-sm font-medium text-balance text-accent-foreground",
              featured && "bg-primary-foreground/15 text-primary-foreground",
            )}
          >
            {service.highlight}
          </p>
        )}
      </div>
    </Link>
  )
}
