import type { RegionDetail, RegionSummary, ServiceDetail, ServiceSummary } from "./types"

export function toServiceSummary({
  id,
  slug,
  title,
  summary,
  highlight,
  icon,
}: ServiceDetail): ServiceSummary {
  return { id, slug, title, summary, highlight, icon }
}

export function toRegionSummary({
  id,
  slug,
  title,
  shortTitle,
  summary,
}: RegionDetail): RegionSummary {
  return { id, slug, title, shortTitle, summary }
}
