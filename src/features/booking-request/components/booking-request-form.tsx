"use client"

import type { DoctorOption } from "@/features/doctors"
import type { ServiceOption } from "@/features/services"
import { fieldA11yProps } from "@/shared/lib/field-a11y"
import { Button } from "@/shared/ui/button"
import { FieldGroup } from "@/shared/ui/field"
import { Input } from "@/shared/ui/input"
import { Textarea } from "@/shared/ui/textarea"

import { useBookingRequestForm } from "../hooks/use-booking-request-form"
import { TIME_WINDOW_LABELS, TIME_WINDOWS } from "../model/booking-request.schema"
import { BookingRequestAlert } from "./booking-request-alert"
import { BookingRequestSuccess } from "./booking-request-success"
import { ConsentField } from "./consent-field"
import { FormField } from "./form-field"
import { HoneypotField } from "./honeypot-field"
import { OptionSelect } from "./option-select"

interface BookingRequestFormProps {
  services: ServiceOption[]
  doctors: DoctorOption[]
}

const TIME_WINDOW_OPTIONS = TIME_WINDOWS.map((value) => ({
  value,
  label: TIME_WINDOW_LABELS[value],
}))

export function BookingRequestForm({ services, doctors }: BookingRequestFormProps) {
  const { state, formAction, handleSubmit, isPending, fieldErrors } = useBookingRequestForm()

  if (state.status === "success") return <BookingRequestSuccess />

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Заявка на прийом"
      className="relative grid gap-6"
    >
      <FieldGroup className="grid gap-5 md:grid-cols-2">
        <FormField name="name" label="Ім'я" error={fieldErrors.name}>
          <Input {...fieldA11yProps("name", fieldErrors.name)} autoComplete="name" />
        </FormField>

        <FormField name="phone" label="Телефон" error={fieldErrors.phone}>
          <Input
            {...fieldA11yProps("phone", fieldErrors.phone)}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+380"
          />
        </FormField>

        <FormField name="serviceId" label="Послуга" error={fieldErrors.serviceId}>
          <OptionSelect
            {...fieldA11yProps("serviceId", fieldErrors.serviceId)}
            placeholder="Оберіть послугу"
            options={services.map((service) => ({ value: service.id, label: service.title }))}
          />
        </FormField>

        {doctors.length > 0 && (
          <FormField name="doctorId" label="Лікар" error={fieldErrors.doctorId} optional>
            <OptionSelect
              {...fieldA11yProps("doctorId", fieldErrors.doctorId)}
              placeholder="Будь-який лікар"
              options={doctors.map((doctor) => ({ value: doctor.id, label: doctor.name }))}
            />
          </FormField>
        )}

        <FormField
          name="preferredDate"
          label="Бажана дата"
          error={fieldErrors.preferredDate}
          optional
        >
          <Input {...fieldA11yProps("preferredDate", fieldErrors.preferredDate)} type="date" />
        </FormField>

        <FormField name="timeWindow" label="Бажаний час" error={fieldErrors.timeWindow}>
          <OptionSelect
            {...fieldA11yProps("timeWindow", fieldErrors.timeWindow)}
            placeholder="Будь-який час"
            defaultValue="any"
            options={TIME_WINDOW_OPTIONS}
          />
        </FormField>

        <div className="md:col-span-2">
          <FormField name="message" label="Коментар" error={fieldErrors.message} optional>
            <Textarea {...fieldA11yProps("message", fieldErrors.message)} rows={4} />
          </FormField>
        </div>
      </FieldGroup>

      <ConsentField error={fieldErrors.consent} />
      <HoneypotField />

      {state.status === "error" && <BookingRequestAlert message={state.message} />}

      <Button
        type="submit"
        size="lg"
        disabled={isPending}
        className="w-full md:w-auto md:justify-self-start"
      >
        {isPending ? "Надсилаємо…" : "Надіслати заявку"}
      </Button>
    </form>
  )
}
