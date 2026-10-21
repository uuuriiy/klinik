import { siteConfig } from "@/shared/config/site"

/** Lazy Google Maps embed (no API key needed for a simple place query). */
export function LocationMap() {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.address.mapsQuery)}&output=embed`

  return (
    <iframe
      title={`Карта: ${siteConfig.address.mapsQuery}`}
      src={src}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="aspect-[4/3] w-full rounded-3xl border border-border bg-sand lg:aspect-auto lg:h-full lg:min-h-[28rem]"
    />
  )
}
