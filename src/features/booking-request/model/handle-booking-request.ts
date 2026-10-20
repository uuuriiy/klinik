import type { BookingNotifier } from "../notifiers/booking-notifier"
import type { BookingRequestState } from "./booking-request-state"
import { isHoneypotFilled, validateBookingRequest } from "./validate-booking-request"

export interface BookingRequestDeps {
  notifier: BookingNotifier
  resolveServiceTitle: (serviceId: string) => Promise<string | undefined>
  resolveDoctorName: (doctorId: string) => Promise<string | undefined>
}

export const SEND_FAILED_MESSAGE =
  "Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам."

/** The booking use case — framework-free, so it is unit-testable with fakes. */
export async function handleBookingRequest(
  formData: FormData,
  deps: BookingRequestDeps,
): Promise<BookingRequestState> {
  // Pretend success so bots get no signal to retry.
  if (isHoneypotFilled(formData)) return { status: "success" }

  const result = validateBookingRequest(formData)
  if (!result.success) return { status: "invalid", fieldErrors: result.fieldErrors }

  const request = result.data
  const serviceTitle = await deps.resolveServiceTitle(request.serviceId)
  if (!serviceTitle) {
    return { status: "invalid", fieldErrors: { serviceId: "Оберіть послугу зі списку" } }
  }

  const doctorName = request.doctorId ? await deps.resolveDoctorName(request.doctorId) : undefined

  try {
    await deps.notifier.notify({ request, serviceTitle, doctorName })
    return { status: "success" }
  } catch (error) {
    console.error("[booking-request] notification failed", error)
    return { status: "error", message: SEND_FAILED_MESSAGE }
  }
}
