export interface DoctorOption {
  id: string
  name: string
}

export interface DoctorPhoto {
  url: string
  alt: string
}

export interface DoctorSummary {
  id: string
  slug: string
  name: string
  role: string
  /** Academic degree / category line, e.g. "Д.мед.н., вища категорія". */
  credentials: string
  /** Short highlight shown on the photo ("Професор", "Керівник центру"). */
  badge?: string
  /** Empty in the CMS → the experience line is hidden. */
  experienceYears?: number | null
  focusAreas: string[]
  /** Uploaded in Sanity; a monogram placeholder is shown until then. */
  photo?: DoctorPhoto | null
  /** Methods (service slugs) the doctor performs. */
  serviceSlugs: string[]
}

export interface EducationEntry {
  year: string
  title: string
  place: string
}

export interface DoctorDetail extends DoctorSummary {
  bio: string[]
  education: EducationEntry[]
  languages: string[]
  quote?: string
}
