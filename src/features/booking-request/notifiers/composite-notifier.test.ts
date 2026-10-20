import { bookingNotification } from "@tests/setup/booking-notification"
import { beforeEach, describe, expect, it, vi } from "vitest"

import type { BookingNotifier } from "./booking-notifier"
import { createCompositeNotifier } from "./composite-notifier"

const succeeding = (name: string): BookingNotifier => ({
  name,
  notify: vi.fn().mockResolvedValue(undefined),
})
const failing = (name: string): BookingNotifier => ({
  name,
  notify: vi.fn().mockRejectedValue(new Error(`${name} down`)),
})

describe("createCompositeNotifier", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => undefined)
  })

  it("delivers to every channel", async () => {
    const telegram = succeeding("telegram")
    const email = succeeding("email")
    const notification = bookingNotification()

    await createCompositeNotifier([telegram, email]).notify(notification)

    expect(telegram.notify).toHaveBeenCalledWith(notification)
    expect(email.notify).toHaveBeenCalledWith(notification)
  })

  it("succeeds when at least one channel delivers", async () => {
    const composite = createCompositeNotifier([failing("telegram"), succeeding("email")])

    await expect(composite.notify(bookingNotification())).resolves.toBeUndefined()
    expect(console.error).toHaveBeenCalledWith(
      "[booking-request] telegram notifier failed",
      expect.any(Error),
    )
  })

  it("fails when every channel fails", async () => {
    const composite = createCompositeNotifier([failing("telegram"), failing("email")])

    await expect(composite.notify(bookingNotification())).rejects.toThrow(
      "All booking notifiers failed",
    )
  })

  it("names itself after its channels", () => {
    expect(createCompositeNotifier([succeeding("telegram"), succeeding("email")]).name).toBe(
      "composite(telegram,email)",
    )
  })
})
