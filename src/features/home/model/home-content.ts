import type { TitledText } from "@/shared/types/content"

// PLACEHOLDER figures — replace with the clinic's real, verifiable numbers before launch.
export const HOME_STATS = [
  { value: "2 500+", label: "операцій щороку" },
  { value: "15", label: "років досвіду команди" },
  { value: "1 день", label: "від консультації до діагнозу" },
  { value: "6", label: "напрямів реабілітації" },
] as const

export const WHY_US: TitledText[] = [
  {
    title: "Діагноз за один візит",
    text: "Огляд, УЗД і рентген в одному місці — без походів по різних клініках.",
  },
  {
    title: "Найменш інвазивний шлях",
    text: "Спершу пробуємо зберегти суглоб: ін'єкції, реабілітація, артроскопія.",
  },
  {
    title: "Одна команда до кінця",
    text: "Хірург, що оперує, веде вас і на реабілітації — без «передачі» між лікарями.",
  },
]

export const PATIENT_PATH: TitledText[] = [
  { title: "Заявка", text: "Онлайн або телефоном — передзвонимо протягом робочого дня." },
  { title: "Консультація", text: "Огляд, УЗД, пояснення діагнозу простими словами." },
  { title: "Лікування", text: "Амбулаторно або в стаціонарі — за планом, який ви розумієте." },
  { title: "Відновлення", text: "Реабілітація й контрольні огляди до повного результату." },
]

/** What a patient gets at the first visit — shown on the consultation booking tile. */
export const CONSULTATION_POINTS = [
  "Огляд і функціональні тести суглоба",
  "УЗД на прийомі, якщо потрібно",
  "Пояснення і письмовий план лікування",
] as const
