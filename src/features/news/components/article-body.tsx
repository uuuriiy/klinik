import { PortableText, type PortableTextBlock } from "next-sanity"

import { Prose } from "@/shared/components/prose"

interface ArticleBodyProps {
  body: PortableTextBlock[]
}

/** Renders Sanity Portable Text with the site's prose styles. */
export function ArticleBody({ body }: ArticleBodyProps) {
  return (
    <Prose>
      <PortableText value={body} />
    </Prose>
  )
}
