const formatter = new Intl.DateTimeFormat("uk-UA", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
})

/** "18 вересня 2026 р." from an ISO date. */
export function formatDate(isoDate: string): string {
  return formatter.format(new Date(isoDate))
}
