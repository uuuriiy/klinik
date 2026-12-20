import Link from "next/link"

import { fieldA11yProps, fieldErrorId } from "@/shared/lib/field-a11y"
import { Checkbox } from "@/shared/ui/checkbox"
import { Field, FieldError, FieldLabel } from "@/shared/ui/field"

interface ConsentFieldProps {
  error?: string
}

export function ConsentField({ error }: ConsentFieldProps) {
  return (
    <Field orientation="horizontal" data-invalid={error !== undefined} className="items-start">
      {/* mt-1 centres the box on the first line of the label, not on the whole block. */}
      <Checkbox {...fieldA11yProps("consent", error)} className="mt-1" />
      <div className="grid gap-1">
        <FieldLabel htmlFor="consent" className="text-base leading-snug font-normal">
          <span>
            Погоджуюсь з{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              політикою конфіденційності
            </Link>{" "}
            та обробкою персональних даних
          </span>
        </FieldLabel>
        <FieldError id={fieldErrorId("consent")}>{error}</FieldError>
      </div>
    </Field>
  )
}
