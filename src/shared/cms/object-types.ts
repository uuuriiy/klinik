import { defineArrayMember, defineField, defineType } from "sanity"

// Reusable object types mirroring src/shared/types/content.ts.

export const titledTextType = defineType({
  name: "titledText",
  title: "Заголовок і текст",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Заголовок",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "text",
      title: "Текст",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
  ],
})

export const factType = defineType({
  name: "fact",
  title: "Факт",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Назва",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "value",
      title: "Значення",
      type: "string",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: "label", subtitle: "value" } },
})

export const faqItemType = defineType({
  name: "faqItem",
  title: "Питання",
  type: "object",
  fields: [
    defineField({
      name: "question",
      title: "Питання",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "answer",
      title: "Відповідь",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: "question" } },
})

export const checklistGroupType = defineType({
  name: "checklistGroup",
  title: "Список",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Заголовок",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "items",
      title: "Пункти",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
  ],
})

export const sharedSchemaTypes = [titledTextType, factType, faqItemType, checklistGroupType]

/** Helpers for array fields of the shared object types. */
export const arrayOf = (type: string) => [defineArrayMember({ type })]

export const stringList = (name: string, title: string) =>
  defineField({ name, title, type: "array", of: [defineArrayMember({ type: "string" })] })

export const orderField = defineField({
  name: "order",
  title: "Порядок у списку",
  type: "number",
  initialValue: 100,
})

export const slugField = (source: string) =>
  defineField({
    name: "slug",
    title: "URL",
    type: "slug",
    options: { source },
    validation: (rule) => rule.required(),
  })
