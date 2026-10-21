// Content shapes shared by several features (and mirrored by their Sanity schemas).

export interface TitledText {
  title: string
  text: string
}

export interface Fact {
  label: string
  value: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface ChecklistGroup {
  title: string
  items: string[]
}

export interface LinkItem {
  label: string
  href: string
}
