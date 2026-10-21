import { getDoctorOptions } from "@/features/doctors"
import { getServiceOptions } from "@/features/services"
import { CallButton } from "@/shared/components/call-button"
import { Eyebrow } from "@/shared/components/eyebrow"
import { Section } from "@/shared/components/section"
import { siteConfig } from "@/shared/config/site"

import { BookingRequestForm } from "./booking-request-form"

interface BookingRequestSectionProps {
  title?: string
  description?: string
  /** Preselects a service (e.g. on its method page). */
  defaultServiceId?: string
  /** Preselects a doctor (e.g. on their profile). */
  defaultDoctorId?: string
}

/** Server container: loads options, delegates rendering to the client form. */
export async function BookingRequestSection({
  title = "Запис на прийом",
  description = "Залиште заявку — адміністратор передзвонить, підбере зручний час і лікаря.",
  defaultServiceId,
  defaultDoctorId,
}: BookingRequestSectionProps) {
  const [services, doctors] = await Promise.all([getServiceOptions(), getDoctorOptions()])

  return (
    <Section id={siteConfig.booking.sectionId} tone="sand" aria-labelledby="booking-title">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
        <div className="grid content-start gap-5">
          <Eyebrow>Онлайн-запис</Eyebrow>
          <h2 id="booking-title" className="text-3xl font-medium tracking-tight md:text-5xl">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground">{description}</p>
          <div className="grid gap-2 border-t border-foreground/10 pt-5">
            <p className="text-sm text-muted-foreground">Зручніше голосом?</p>
            <CallButton className="w-fit" />
          </div>
        </div>
        <div className="rounded-3xl bg-card p-6 shadow-sm ring-1 ring-border md:p-10">
          <BookingRequestForm
            services={services}
            doctors={doctors}
            defaultServiceId={defaultServiceId}
            defaultDoctorId={defaultDoctorId}
          />
        </div>
      </div>
    </Section>
  )
}
