import { defineArrayMember, defineField, defineType } from "sanity"

export const doctorType = defineType({
  name: "doctor",
  title: "Лікар",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "ПІБ",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL",
      type: "slug",
      options: { source: "name" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "photo",
      title: "Фото",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt-текст", type: "string" })],
    }),
    defineField({ name: "position", title: "Посада", type: "string" }),
    defineField({ name: "qualification", title: "Кваліфікація", type: "string" }),
    defineField({
      name: "specialties",
      title: "Напрямки",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "service" }] })],
    }),
    defineField({
      name: "bio",
      title: "Біографія",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
    }),
    defineField({ name: "order", title: "Порядок у списку", type: "number", initialValue: 100 }),
  ],
  preview: { select: { title: "name", subtitle: "position", media: "photo" } },
})
