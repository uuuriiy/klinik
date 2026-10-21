import { defineArrayMember, defineField, defineType } from "sanity"

import { arrayOf, orderField, slugField, stringList } from "@/shared/cms/object-types"

export const regionType = defineType({
  name: "region",
  title: "Ділянка тіла",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Назва",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "shortTitle",
      title: "Коротка назва (кнопка «Що вас турбує?»)",
      type: "string",
      validation: (rule) => rule.required().max(20),
    }),
    slugField("title"),
    defineField({ name: "summary", title: "Короткий опис", type: "text", rows: 2 }),
    orderField,
    defineField({ name: "lead", title: "Вступ", type: "text", rows: 4 }),
    stringList("symptoms", "Симптоми"),
    defineField({
      name: "conditions",
      title: "Захворювання",
      type: "array",
      of: arrayOf("titledText"),
    }),
    defineField({
      name: "procedureGroups",
      title: "Групи операцій",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "procedureGroup",
          fields: [
            defineField({ name: "title", title: "Назва", type: "string" }),
            defineField({ name: "text", title: "Опис", type: "text", rows: 2 }),
            stringList("procedures", "Процедури"),
            defineField({
              name: "service",
              title: "Метод лікування",
              type: "reference",
              to: [{ type: "service" }],
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "faq",
      title: "Питання та відповіді",
      type: "array",
      of: arrayOf("faqItem"),
    }),
  ],
  orderings: [{ title: "Порядок", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
})
