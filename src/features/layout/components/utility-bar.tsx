import { ClockIcon, MapPinIcon } from "lucide-react"

import { fullAddress, siteConfig } from "@/shared/config/site"

const weekdays = siteConfig.workingHours[0]
const hoursLabel = weekdays ? `${weekdays.days} ${weekdays.hours}` : siteConfig.appointmentNote

/** Thin top bar (desktop): address, hours, messengers — what local patients look for first. */
export function UtilityBar() {
  return (
    <div className="hidden bg-forest text-sm text-forest-foreground lg:block">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-6 px-8">
        <div className="flex items-center gap-6 text-forest-muted">
          <span className="flex items-center gap-2">
            <MapPinIcon aria-hidden="true" className="size-4" />
            {fullAddress}
          </span>
          <span className="flex items-center gap-2">
            <ClockIcon aria-hidden="true" className="size-4" />
            {hoursLabel}
          </span>
        </div>
        <ul className="flex items-center gap-5">
          {siteConfig.messengers.map((messenger) => (
            <li key={messenger.label}>
              <a href={messenger.href} className="hover:underline">
                {messenger.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
