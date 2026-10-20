import { describe, expect, it } from "vitest"

import { bookingFormData } from "@tests/setup/booking-form-data"
import { isHoneypotFilled, validateBookingRequest } from "./validate-booking-request"

describe("validateBookingRequest", () => {
  it("accepts a complete request and normalizes the phone", () => {
    const result = validateBookingRequest(
      bookingFormData({ preferredDate: "2026-11-03", message: "  Болить коліно  " }),
    )

    expect(result).toEqual({
      success: true,
      data: {
        serviceId: "fallback-consultation",
        timeWindow: "morning",
        name: "Олена Петренко",
        phone: "+380671234567",
        preferredDate: "2026-11-03",
        message: "Болить коліно",
        consent: true,
      },
    })
  })

  it("treats empty optional fields as absent and defaults the time window", () => {
    const result = validateBookingRequest(
      bookingFormData({ doctorId: "", preferredDate: "", message: "  ", timeWindow: undefined }),
    )

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.doctorId).toBeUndefined()
      expect(result.data.preferredDate).toBeUndefined()
      expect(result.data.message).toBeUndefined()
      expect(result.data.timeWindow).toBe("any")
    }
  })

  it("returns the first error per field", () => {
    const result = validateBookingRequest(
      bookingFormData({ serviceId: undefined, name: "А", phone: "123", consent: undefined }),
    )

    expect(result).toEqual({
      success: false,
      fieldErrors: {
        serviceId: "Оберіть послугу",
        name: "Ім'я занадто коротке",
        phone: "Вкажіть номер у форматі +380XXXXXXXXX",
        consent: "Потрібна згода на обробку персональних даних",
      },
    })
  })

  it("rejects malformed dates and unknown time windows", () => {
    const result = validateBookingRequest(
      bookingFormData({ preferredDate: "03.11.2026", timeWindow: "night" }),
    )

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.fieldErrors.preferredDate).toBe("Вкажіть коректну дату")
      expect(result.fieldErrors.timeWindow).toBe("Оберіть час")
    }
  })
})

describe("isHoneypotFilled", () => {
  it("is false for real users", () => {
    expect(isHoneypotFilled(bookingFormData())).toBe(false)
  })

  it("is true when a bot fills the hidden field", () => {
    expect(isHoneypotFilled(bookingFormData({ website: "https://spam.example" }))).toBe(true)
  })
})
