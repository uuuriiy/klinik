import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"

import { siteConfig } from "@/shared/config/site"

import { formatYears } from "../lib/format-experience"
import { doctorHref } from "../lib/routes"
import type { DoctorSummary } from "../model/types"
import { DoctorPortrait } from "./doctor-portrait"

interface DoctorCardProps {
  doctor: DoctorSummary
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const href = doctorHref(doctor.slug)

  return (
    <article className="flex h-full flex-col gap-4">
      <Link href={href} className="group grid gap-4">
        <DoctorPortrait
          name={doctor.name}
          badge={doctor.badge}
          photo={doctor.photo}
          className="transition-transform duration-300 group-hover:-translate-y-1"
        />
        <div className="grid gap-1">
          <h3 className="text-lg font-medium group-hover:text-primary md:text-xl">{doctor.name}</h3>
          <p className="text-sm text-muted-foreground md:text-base">{doctor.role}</p>
        </div>
      </Link>
      {!!doctor.experienceYears && (
        <p className="text-sm">
          <span className="text-muted-foreground">Досвід </span>
          <span className="font-medium">{formatYears(doctor.experienceYears)}</span>
        </p>
      )}
      {doctor.focusAreas.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {doctor.focusAreas.slice(0, 2).map((area) => (
            <li key={area} className="rounded-full bg-sand px-3 py-1 text-xs">
              {area}
            </li>
          ))}
        </ul>
      )}
      <Link
        href={`${href}#${siteConfig.booking.sectionId}`}
        className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
      >
        Записатися
        <ArrowRightIcon aria-hidden="true" className="size-4" />
        <span className="sr-only">до лікаря {doctor.name}</span>
      </Link>
    </article>
  )
}
