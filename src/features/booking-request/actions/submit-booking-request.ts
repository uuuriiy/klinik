"use server"

import { getDoctorOptions } from "@/features/doctors"
import { getServiceOptions } from "@/features/services"
import { getServerEnv } from "@/shared/lib/env.server"

import type { BookingRequestState } from "../model/booking-request-state"
import { handleBookingRequest } from "../model/handle-booking-request"
import { createBookingNotifier } from "../notifiers/create-booking-notifier"

/** Composition root: wires real dependencies into the framework-free use case. */
export async function submitBookingRequest(
  _previousState: BookingRequestState,
  formData: FormData,
): Promise<BookingRequestState> {
  return handleBookingRequest(formData, {
    notifier: createBookingNotifier(getServerEnv()),
    resolveServiceTitle: async (id) =>
      (await getServiceOptions()).find((service) => service.id === id)?.title,
    resolveDoctorName: async (id) =>
      (await getDoctorOptions()).find((doctor) => doctor.id === id)?.name,
  })
}
