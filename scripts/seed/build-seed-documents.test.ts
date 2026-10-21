import { describe, expect, it } from "vitest"

import { buildSeedDocuments } from "./build-seed-documents"

const documents = buildSeedDocuments()
const ids = new Set(documents.map((document) => document._id))

/** Walks a document and collects every value matching `pick`. */
function collect(
  value: unknown,
  pick: (node: Record<string, unknown>) => boolean,
  found: Record<string, unknown>[] = [],
) {
  if (Array.isArray(value)) value.forEach((item) => collect(item, pick, found))
  else if (value && typeof value === "object") {
    const node = value as Record<string, unknown>
    if (pick(node)) found.push(node)
    Object.values(node).forEach((child) => collect(child, pick, found))
  }
  return found
}

describe("buildSeedDocuments", () => {
  it("creates every content type with unique ids", () => {
    expect(ids.size).toBe(documents.length)
    expect(new Set(documents.map((document) => document._type))).toEqual(
      new Set(["region", "service", "doctor", "rehabProgram", "article"]),
    )
  })

  it("only references documents that are part of the seed", () => {
    const refs = collect(documents, (node) => node._type === "reference")
    expect(refs.length).toBeGreaterThan(0)
    for (const ref of refs) expect(ids).toContain(ref._ref)
  })

  it("gives every object inside an array a unique _key", () => {
    for (const document of documents) {
      const arrays = collect(document, () => true).flatMap((node) =>
        Object.values(node).filter(Array.isArray),
      )
      for (const array of arrays) {
        const objects = (array as unknown[]).filter(
          (item) => typeof item === "object" && item !== null,
        )
        const keys = objects.map((item) => (item as { _key?: string })._key)
        expect(keys.every((key) => typeof key === "string")).toBe(true)
        expect(new Set(keys).size).toBe(keys.length)
      }
    }
  })
})
