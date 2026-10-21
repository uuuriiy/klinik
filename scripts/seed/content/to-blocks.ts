import type { PortableTextBlock } from "next-sanity"

type BlockSpec = string | { h2: string } | { list: string[] } | { quote: string }

let keySeed = 0
const key = () => `k${(keySeed++).toString(36)}`

function block(text: string, style = "normal", listItem?: "bullet"): PortableTextBlock {
  return {
    _type: "block",
    _key: key(),
    style,
    markDefs: [],
    children: [{ _type: "span", _key: key(), text, marks: [] }],
    ...(listItem ? { listItem, level: 1 } : {}),
  }
}

/** Builds Portable Text (the format Sanity stores) from compact sample-content specs. */
export function toBlocks(specs: BlockSpec[]): PortableTextBlock[] {
  return specs.flatMap((spec) => {
    if (typeof spec === "string") return [block(spec)]
    if ("h2" in spec) return [block(spec.h2, "h2")]
    if ("quote" in spec) return [block(spec.quote, "blockquote")]
    return spec.list.map((item) => block(item, "normal", "bullet"))
  })
}
