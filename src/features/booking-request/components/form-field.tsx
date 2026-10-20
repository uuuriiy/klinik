import type { ReactNode } from "react"

import { fieldErrorId } from "@/shared/lib/field-a11y"
import { Field, FieldError, FieldLabel } from "@/shared/ui/field"

interface FormFieldProps {
  name: string
  label: string
  error?: string
  optional?: boolean
  children: ReactNode
}

/** Label + any control (passed as children) + error. Open for new control types. */
export function FormField({ name, label, error, optional = false, children }: FormFieldProps) {
  return (
    <Field data-invalid={error !== undefined}>
      <FieldLabel htmlFor={name}>
        {label}
        {optional && (
          <span className="font-normal text-muted-foreground">(необов&apos;язково)</span>
        )}
      </FieldLabel>
      {children}
      <FieldError id={fieldErrorId(name)}>{error}</FieldError>
    </Field>
  )
}
