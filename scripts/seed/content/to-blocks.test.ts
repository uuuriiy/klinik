import { describe, expect, it } from "vitest"

import { toBlocks } from "./to-blocks"

const text = (block: { children?: unknown }) =>
  (block.children as { text: string }[]).map((child) => child.text).join("")

describe("toBlocks", () => {
  it("maps specs to Portable Text blocks with the right styles", () => {
    const blocks = toBlocks(["Абзац", { h2: "Заголовок" }, { quote: "Цитата" }])

    expect(blocks.map((block) => block.style)).toEqual(["normal", "h2", "blockquote"])
    expect(blocks.map(text)).toEqual(["Абзац", "Заголовок", "Цитата"])
  })

  it("expands a list into bullet blocks", () => {
    const blocks = toBlocks([{ list: ["Перший", "Другий"] }])

    expect(blocks).toHaveLength(2)
    expect(blocks.every((block) => block.listItem === "bullet" && block.level === 1)).toBe(true)
    expect(blocks.map(text)).toEqual(["Перший", "Другий"])
  })

  it("gives every block and span a unique key", () => {
    const blocks = toBlocks(["a", "b", { list: ["c", "d"] }])
    const keys = blocks.flatMap((block) => [
      block._key,
      ...(block.children as { _key: string }[]).map((child) => child._key),
    ])

    expect(new Set(keys).size).toBe(keys.length)
  })
})
