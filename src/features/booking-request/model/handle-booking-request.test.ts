import { beforeEach, describe, expect, it, vi } from "vitest"

import { bookingFormData } from "@tests/setup/booking-form-data"
import type { BookingNotifier } from "../notifiers/booking-notifier"
import {
  handleBookingRequest,
  SEND_FAILED_MESSAGE,
  type BookingRequestDeps,
} from "./handle-booking-request"

function createDeps(overrides: Partial<BookingRequestDeps> = {}) {
  const notify = vi.fn<BookingNotifier["notify"]>().mockResolvedValue(undefined)
  const deps: BookingRequestDeps = {
    notifier: { name: "fake", notify },
    resolveServiceTitle: (id) =>
      Promise.resolve(id === "fallback-consultation" ? "Консультація ортопеда" : undefined),
    resolveDoctorName: (id) => Promise.resolve(id === "doc-1" ? "Іван Коваль" : undefined),
    ...overrides,
  }
  return { deps, notify }
}

describe("handleBookingRequest", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => undefined)
  })

  it("notifies with resolved service and doctor names", async () => {
    const { deps, notify } = createDeps()

    const state = await handleBookingRequest(bookingFormData({ doctorId: "doc-1" }), deps)

    expect(state).toEqual({ status: "success" })
    expect(notify).toHaveBeenCalledWith({
      request: expect.objectContaining({ phone: "+380671234567", doctorId: "doc-1" }),
      serviceTitle: "Консультація ортопеда",
      doctorName: "Іван Коваль",
    })
  })

  it("returns field errors without notifying", async () => {
    const { deps, notify } = createDeps()

    const state = await handleBookingRequest(bookingFormData({ phone: "123" }), deps)

    expect(state).toMatchObject({ status: "invalid", fieldErrors: { phone: expect.any(String) } })
    expect(notify).not.toHaveBeenCalled()
  })

  it("rejects services that do not exist", async () => {
    const { deps, notify } = createDeps()

    const state = await handleBookingRequest(bookingFormData({ serviceId: "forged-id" }), deps)

    expect(state).toEqual({
      status: "invalid",
      fieldErrors: { serviceId: "Оберіть послугу зі списку" },
    })
    expect(notify).not.toHaveBeenCalled()
  })

  it("silently accepts and drops honeypot submissions", async () => {
    const { deps, notify } = createDeps()

    const state = await handleBookingRequest(bookingFormData({ website: "spam" }), deps)

    expect(state).toEqual({ status: "success" })
    expect(notify).not.toHaveBeenCalled()
  })

  it("returns a friendly error when delivery fails", async () => {
    const { deps, notify } = createDeps()
    notify.mockRejectedValue(new Error("network down"))

    const state = await handleBookingRequest(bookingFormData(), deps)

    expect(state).toEqual({ status: "error", message: SEND_FAILED_MESSAGE })
  })
})
