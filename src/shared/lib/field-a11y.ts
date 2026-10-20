/** Wires a form control to its label and error message for assistive tech. */
export function fieldA11yProps(name: string, error: string | undefined) {
  return {
    id: name,
    name,
    "aria-invalid": error !== undefined,
    "aria-describedby": error !== undefined ? fieldErrorId(name) : undefined,
  }
}

export function fieldErrorId(name: string): string {
  return `${name}-error`
}
