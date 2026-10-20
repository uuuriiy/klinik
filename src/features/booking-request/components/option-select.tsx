import type { ComponentProps } from "react"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select"

interface Option {
  value: string
  label: string
}

interface OptionSelectProps extends Omit<ComponentProps<typeof SelectTrigger>, "children"> {
  name: string
  options: Option[]
  placeholder: string
  defaultValue?: string
}

/** Radix Select that posts its value with the form (`name`) and accepts a11y props on the trigger. */
export function OptionSelect({
  name,
  options,
  placeholder,
  defaultValue,
  className,
  ...triggerProps
}: OptionSelectProps) {
  return (
    <Select name={name} defaultValue={defaultValue}>
      <SelectTrigger className={className ?? "w-full"} {...triggerProps}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
