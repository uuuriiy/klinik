import type { ServiceOption } from "./types"

// Used only while Sanity is not connected (local dev, tests).
export const FALLBACK_SERVICE_OPTIONS: ServiceOption[] = [
  { id: "fallback-consultation", title: "Консультація ортопеда" },
  { id: "fallback-arthroscopy", title: "Артроскопія" },
  { id: "fallback-arthroplasty", title: "Ендопротезування суглобів" },
  { id: "fallback-fractures", title: "Лікування переломів" },
  { id: "fallback-prp", title: "Ін'єкції та PRP-терапія" },
  { id: "fallback-rehabilitation", title: "Реабілітація" },
]
