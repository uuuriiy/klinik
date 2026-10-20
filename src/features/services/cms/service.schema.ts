import { defineField, defineType } from "sanity"

export const serviceType = defineType({
  name: "service",
  title: "Послуга",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Назва",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Короткий опис",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "order",
      title: "Порядок у списку",
      type: "number",
      initialValue: 100,
    }),
  ],
  orderings: [{ title: "Порядок", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
})
