import { defineArrayMember, defineField, defineType } from "sanity"

import { orderField, slugField, stringList } from "@/shared/cms/object-types"

export const doctorType = defineType({
  name: "doctor",
  title: "Лікар",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Ім'я та прізвище",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    slugField("name"),
    defineField({
      name: "photo",
      title: "Фото",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt-текст", type: "string" })],
    }),
    defineField({
      name: "role",
      title: "Посада",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "credentials", title: "Науковий ступінь / категорія", type: "string" }),
    defineField({
      name: "badge",
      title: "Позначка на фото",
      type: "string",
      description: "Напр. «Професор», «Керівник центру»",
    }),
    defineField({
      name: "experienceYears",
      title: "Досвід, років",
      type: "number",
      validation: (rule) => rule.min(0).integer(),
    }),
    stringList("focusAreas", "Напрями (теги, до 3)"),
    defineField({
      name: "services",
      title: "Методи лікування",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "service" }] })],
    }),
    defineField({
      name: "bio",
      title: "Про лікаря (абзаци)",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 4 })],
    }),
    defineField({
      name: "education",
      title: "Освіта та кваліфікація",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "educationEntry",
          fields: [
            defineField({ name: "year", title: "Рік", type: "string" }),
            defineField({ name: "title", title: "Ступінь / спеціальність", type: "string" }),
            defineField({ name: "place", title: "Заклад", type: "string" }),
          ],
          preview: { select: { title: "title", subtitle: "year" } },
        }),
      ],
    }),
    stringList("languages", "Мови консультацій"),
    defineField({ name: "quote", title: "Цитата лікаря", type: "text", rows: 2 }),
    orderField,
  ],
  orderings: [{ title: "Порядок", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
})
