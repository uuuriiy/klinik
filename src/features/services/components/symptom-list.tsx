interface SymptomListProps {
  symptoms: string[]
}

/** "Чи знайоме вам?" card in the region hero. */
export function SymptomList({ symptoms }: SymptomListProps) {
  return (
    <div className="rounded-3xl bg-card p-6 ring-1 ring-border md:p-8">
      <p className="mb-4 font-heading text-xl">Чи знайоме вам?</p>
      <ul className="grid gap-3">
        {symptoms.map((symptom) => (
          <li key={symptom} className="flex gap-3">
            <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-clay" />
            {symptom}
          </li>
        ))}
      </ul>
    </div>
  )
}
