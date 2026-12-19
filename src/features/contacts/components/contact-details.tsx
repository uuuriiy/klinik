import { ClockIcon, MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon } from "lucide-react"

import { fullAddress, mapsRouteUrl, siteConfig } from "@/shared/config/site"

import { DetailRow } from "./detail-row"

export function ContactDetails() {
  return (
    <div className="grid">
      <DetailRow icon={<MapPinIcon aria-hidden="true" className="size-5" />} title="Адреса">
        <p className="text-lg font-medium">{fullAddress}</p>
        {!!siteConfig.address.building && (
          <p className="text-muted-foreground">{siteConfig.address.building}</p>
        )}
        <a
          href={mapsRouteUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-1 w-fit font-medium text-primary underline-offset-4 hover:underline"
        >
          Прокласти маршрут
        </a>
      </DetailRow>
      <DetailRow icon={<PhoneIcon aria-hidden="true" className="size-5" />} title="Телефон">
        <a href={siteConfig.phone.href} className="text-lg font-medium hover:text-primary">
          {siteConfig.phone.display}
        </a>
        <p className="text-muted-foreground">Запис на консультацію та довідки</p>
      </DetailRow>
      <DetailRow
        icon={<MessageCircleIcon aria-hidden="true" className="size-5" />}
        title="Месенджери"
      >
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {siteConfig.messengers.map((messenger) => (
            <li key={messenger.label}>
              <a href={messenger.href} className="text-lg font-medium hover:text-primary">
                {messenger.label}
              </a>
            </li>
          ))}
        </ul>
      </DetailRow>
      {!!siteConfig.email && (
        <DetailRow icon={<MailIcon aria-hidden="true" className="size-5" />} title="Email">
          <a href={`mailto:${siteConfig.email}`} className="text-lg font-medium hover:text-primary">
            {siteConfig.email}
          </a>
        </DetailRow>
      )}
      <DetailRow icon={<ClockIcon aria-hidden="true" className="size-5" />} title="Графік роботи">
        {siteConfig.workingHours.length > 0 ? (
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-lg">
            {siteConfig.workingHours.map(({ days, hours }) => (
              <div key={days} className="contents">
                <dt className="text-muted-foreground">{days}</dt>
                <dd className="font-medium">{hours}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-lg font-medium">{siteConfig.appointmentNote}</p>
        )}
      </DetailRow>
    </div>
  )
}
