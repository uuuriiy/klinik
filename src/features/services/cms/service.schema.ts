import { defineArrayMember, defineField, defineType } from "sanity"

import { arrayOf, orderField, slugField, stringList } from "@/shared/cms/object-types"

import { SERVICE_ICONS } from "../model/types"

export const serviceType = defineType({
  name: "service",
  title: "Послуга (метод лікування)",
  type: "document",
  groups: [
    { name: "main", title: "Основне", default: true },
    { name: "content", title: "Зміст сторінки" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Назва",
      type: "string",
      group: "main",
      validation: (rule) => rule.required(),
    }),
    { ...slugField("title"), group: "main" },
    defineField({
      name: "summary",
      title: "Короткий опис (картка)",
      type: "text",
      rows: 2,
      group: "main",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "highlight",
      title: "Результат для пацієнта (1 рядок на картці)",
      type: "string",
      group: "main",
      description: "Напр. «Додому через 1–2 дні»",
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: "icon",
      title: "Іконка",
      type: "string",
      group: "main",
      options: { list: [...SERVICE_ICONS] },
      initialValue: "consultation",
    }),
    { ...orderField, group: "main" },
    defineField({ name: "lead", title: "Вступ", type: "text", rows: 4, group: "content" }),
    defineField({
      name: "facts",
      title: "Ключові факти",
      type: "array",
      of: arrayOf("fact"),
      group: "content",
    }),
    defineField({
      name: "benefits",
      title: "Переваги",
      type: "array",
      of: arrayOf("titledText"),
      group: "content",
    }),
    defineField({
      name: "directions",
      title: "Напрями",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          type: "object",
          name: "serviceDirection",
          fields: [
            defineField({ name: "title", title: "Назва", type: "string" }),
            defineField({ name: "text", title: "Опис", type: "text", rows: 3 }),
            stringList("procedures", "Процедури"),
            defineField({
              name: "region",
              title: "Ділянка тіла",
              type: "reference",
              to: [{ type: "region" }],
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "steps",
      title: "Етапи лікування",
      type: "array",
      of: arrayOf("titledText"),
      group: "content",
    }),
    defineField({
      name: "indications",
      title: "Показання",
      type: "array",
      of: arrayOf("titledText"),
      group: "content",
    }),
    defineField({
      name: "preparation",
      title: "Підготовка",
      type: "array",
      of: arrayOf("checklistGroup"),
      group: "content",
    }),
    defineField({
      name: "faq",
      title: "Питання та відповіді",
      type: "array",
      of: arrayOf("faqItem"),
      group: "content",
    }),
  ],
  orderings: [{ title: "Порядок", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "summary" } },
})
