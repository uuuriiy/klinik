import { describe, expect, it } from "vitest"

import { formatUaPhone, normalizeUaPhone } from "./phone"

describe("normalizeUaPhone", () => {
  it.each([
    ["0671234567", "+380671234567"],
    ["067 123 45 67", "+380671234567"],
    ["+38 (067) 123-45-67", "+380671234567"],
    ["380671234567", "+380671234567"],
    ["671234567", "+380671234567"],
  ])("normalizes %s", (input, expected) => {
    expect(normalizeUaPhone(input)).toBe(expected)
  })

  it.each(["", "123", "06712345678", "+48 123 456 789", "phone"])("rejects %s", (input) => {
    expect(normalizeUaPhone(input)).toBeNull()
  })
})

describe("formatUaPhone", () => {
  it("formats E.164 for humans", () => {
    expect(formatUaPhone("+380671234567")).toBe("+38 (067) 123-45-67")
  })

  it("returns unknown formats unchanged", () => {
    expect(formatUaPhone("+48123456789")).toBe("+48123456789")
  })
})
