import { defineArrayMember, defineField, defineType } from "sanity"

import { slugField } from "@/shared/cms/object-types"

import { ARTICLE_CATEGORIES } from "../model/types"

export const articleType = defineType({
  name: "article",
  title: "Новина / стаття",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Заголовок",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    slugField("title"),
    defineField({
      name: "category",
      title: "Категорія",
      type: "string",
      options: {
        list: Object.entries(ARTICLE_CATEGORIES).map(([value, title]) => ({ value, title })),
        layout: "radio",
      },
      initialValue: "patients",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Дата публікації",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Анонс",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(220),
    }),
    defineField({
      name: "cover",
      title: "Обкладинка",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt-текст", type: "string" })],
    }),
    defineField({
      name: "body",
      title: "Текст",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Абзац", value: "normal" },
            { title: "Заголовок", value: "h2" },
            { title: "Підзаголовок", value: "h3" },
            { title: "Цитата", value: "blockquote" },
          ],
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: "Нові спочатку",
      name: "publishedDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: { select: { title: "title", subtitle: "publishedAt", media: "cover" } },
})
