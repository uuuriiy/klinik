interface JsonLdProps {
  data: Record<string, unknown>
}

/** Structured data for search engines (schema.org). */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // `<` is escaped so CMS content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
