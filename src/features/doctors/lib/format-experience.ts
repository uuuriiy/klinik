/** "1 рік", "3 роки", "12 років" — Ukrainian plural rules. */
export function formatYears(years: number): string {
  const lastTwo = years % 100
  const last = years % 10
  if (lastTwo >= 11 && lastTwo <= 14) return `${years} років`
  if (last === 1) return `${years} рік`
  if (last >= 2 && last <= 4) return `${years} роки`
  return `${years} років`
}
