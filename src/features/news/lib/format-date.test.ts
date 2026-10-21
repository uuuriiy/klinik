import { describe, expect, it } from "vitest"

import { formatDate } from "./format-date"

describe("formatDate", () => {
  it("formats an ISO date in Ukrainian", () => {
    expect(formatDate("2026-09-18")).toBe("18 вересня 2026 р.")
  })
})
