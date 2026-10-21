import { describe, expect, it } from "vitest"

import { formatYears } from "./format-experience"

describe("formatYears", () => {
  it.each([
    [1, "1 рік"],
    [2, "2 роки"],
    [4, "4 роки"],
    [5, "5 років"],
    [11, "11 років"],
    [14, "14 років"],
    [21, "21 рік"],
    [24, "24 роки"],
    [112, "112 років"],
  ])("formats %i", (years, expected) => {
    expect(formatYears(years)).toBe(expected)
  })
})
