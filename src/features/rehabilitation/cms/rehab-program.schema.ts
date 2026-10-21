import { defineField, defineType } from "sanity"

import { arrayOf, orderField, slugField, stringList } from "@/shared/cms/object-types"

import { PROGRAM_KINDS } from "../model/types"

export const rehabProgramType = defineType({
  name: "rehabProgram",
  title: "Програма реабілітації",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Назва",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    slugField("title"),
    defineField({
      name: "kind",
      title: "Тип",
      type: "string",
      options: {
        list: PROGRAM_KINDS.map((value) => ({
          value,
          title: value === "program" ? "Програма" : "Апаратна методика",
        })),
        layout: "radio",
      },
      initialValue: "program",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Короткий опис",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    orderField,
    defineField({ name: "lead", title: "Вступ", type: "text", rows: 4 }),
    defineField({
      name: "course",
      title: "Курс (тривалість, частота…)",
      type: "array",
      of: arrayOf("fact"),
    }),
    stringList("forWhom", "Кому підходить"),
    defineField({
      name: "includes",
      title: "Що входить",
      type: "array",
      of: arrayOf("titledText"),
    }),
    stringList("contraindications", "Протипоказання"),
    defineField({
      name: "faq",
      title: "Питання та відповіді",
      type: "array",
      of: arrayOf("faqItem"),
    }),
  ],
  orderings: [{ title: "Порядок", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
})
