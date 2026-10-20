import { getDoctorOptions } from "@/features/doctors"
import { getServiceOptions } from "@/features/services"
import { siteConfig } from "@/shared/config/site"

import { BookingRequestForm } from "./booking-request-form"

/** Server container: loads options, delegates rendering to the client form. */
export async function BookingRequestSection() {
  const [services, doctors] = await Promise.all([getServiceOptions(), getDoctorOptions()])

  return (
    <section
      id={siteConfig.booking.sectionId}
      aria-labelledby="booking-title"
      className="scroll-mt-24"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:px-6 lg:grid-cols-[1fr_2fr] lg:gap-12 lg:py-24">
        <div className="grid content-start gap-3">
          <h2 id="booking-title" className="font-heading text-3xl font-semibold tracking-tight">
            Запис на прийом
          </h2>
          <p className="text-muted-foreground">
            Залиште заявку — адміністратор передзвонить, підбере зручний час і лікаря.
          </p>
        </div>
        <BookingRequestForm services={services} doctors={doctors} />
      </div>
    </section>
  )
}
