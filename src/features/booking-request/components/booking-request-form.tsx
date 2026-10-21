"use client"

import type { DoctorOption } from "@/features/doctors"
import type { ServiceOption } from "@/features/services"
import { siteConfig } from "@/shared/config/site"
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
import { OptionalDetails } from "./optional-details"

interface BookingRequestFormProps {
  services: ServiceOption[]
  doctors: DoctorOption[]
  defaultServiceId?: string
  defaultDoctorId?: string
}

const TIME_WINDOW_OPTIONS = TIME_WINDOWS.map((value) => ({
  value,
  label: TIME_WINDOW_LABELS[value],
}))

export function BookingRequestForm({
  services,
  doctors,
  defaultServiceId,
  defaultDoctorId,
}: BookingRequestFormProps) {
  const { state, formAction, handleSubmit, isPending, fieldErrors } = useBookingRequestForm()

  if (state.status === "success") return <BookingRequestSuccess />

  const hasDoctors = doctors.length > 0
  // A doctor chosen on their profile stays visible; otherwise it's an optional detail.
  const showDoctorUpfront = hasDoctors && !!defaultDoctorId
  const hasDetailErrors = [
    fieldErrors.doctorId,
    fieldErrors.preferredDate,
    fieldErrors.timeWindow,
    fieldErrors.message,
  ].some((error) => error !== undefined)

  const doctorField = hasDoctors && (
    <FormField name="doctorId" label="Лікар" error={fieldErrors.doctorId} optional>
      <OptionSelect
        {...fieldA11yProps("doctorId", fieldErrors.doctorId)}
        placeholder="Будь-який лікар"
        defaultValue={defaultDoctorId}
        options={doctors.map((doctor) => ({ value: doctor.id, label: doctor.name }))}
      />
    </FormField>
  )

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
            defaultValue={defaultServiceId}
            options={services.map((service) => ({ value: service.id, label: service.title }))}
          />
        </FormField>

        {showDoctorUpfront && doctorField}

        <OptionalDetails forceOpen={hasDetailErrors}>
          {!showDoctorUpfront && doctorField}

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
              <Textarea
                {...fieldA11yProps("message", fieldErrors.message)}
                rows={3}
                placeholder="Що турбує, як давно, чи були травми"
              />
            </FormField>
          </div>
        </OptionalDetails>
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

      <p className="text-muted-foreground">
        Передзвонимо протягом робочого дня. Або просто зателефонуйте:{" "}
        <a
          href={siteConfig.phone.href}
          className="font-semibold whitespace-nowrap text-foreground underline-offset-4 hover:underline"
        >
          {siteConfig.phone.display}
        </a>
      </p>
    </form>
  )
}
