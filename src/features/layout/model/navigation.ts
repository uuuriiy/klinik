export interface NavLink {
  label: string
  href: string
}

export interface NavItem extends NavLink {
  children?: NavLink[]
}

export const MAIN_NAVIGATION: NavItem[] = [
  {
    label: "Послуги",
    href: "/services",
    children: [
      { label: "Усі послуги", href: "/services" },
      { label: "Консультації ортопеда", href: "/services/consultations" },
      { label: "Артроскопія", href: "/services/arthroscopy" },
      { label: "Ендопротезування", href: "/services/arthroplasty" },
      { label: "Лікування переломів", href: "/services/fractures" },
      { label: "Ін'єкції та PRP-терапія", href: "/services/prp" },
    ],
  },
  { label: "Команда", href: "/team" },
  {
    label: "Реабілітація",
    href: "/rehabilitation",
    children: [
      { label: "Усі програми", href: "/rehabilitation" },
      { label: "Функціональні тренування", href: "/rehabilitation/functional-training" },
      { label: "Мануальна терапія", href: "/rehabilitation/manual-therapy" },
      { label: "Післяопераційна реабілітація", href: "/rehabilitation/post-operative" },
      { label: "Кінезіотерапія", href: "/rehabilitation/kinesiotherapy" },
      { label: "Фізіотерапія", href: "/rehabilitation/physiotherapy" },
    ],
  },
  { label: "Новини", href: "/news" },
  { label: "Контакти", href: "/contacts" },
]
