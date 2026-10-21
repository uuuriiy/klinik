import type { FaqItem } from "@/shared/types/content"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/shared/ui/accordion"

import { JsonLd } from "./json-ld"

interface FaqListProps {
  items: FaqItem[]
}

/** Accordion of questions + FAQPage structured data. */
export function FaqList({ items }: FaqListProps) {
  return (
    <>
      <Accordion type="single" collapsible className="border-y border-border">
        {items.map((item) => (
          <AccordionItem key={item.question} value={item.question} className="border-border">
            <AccordionTrigger className="py-5 text-lg font-medium hover:no-underline md:text-xl">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="max-w-3xl pb-6 text-base text-muted-foreground">
              <p>{item.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
    </>
  )
}
