import Link from "next/link"
import { Fragment } from "react"

import { siteConfig } from "@/shared/config/site"
import type { LinkItem } from "@/shared/types/content"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/shared/ui/breadcrumb"

import { JsonLd } from "./json-ld"

interface BreadcrumbsProps {
  /** Trail after "Головна"; the last item is the current page. */
  items: LinkItem[]
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const trail: LinkItem[] = [{ label: "Головна", href: "/" }, ...items]

  return (
    <>
      <Breadcrumb>
        <BreadcrumbList>
          {trail.map((item, index) => {
            const isLast = index === trail.length - 1
            return (
              <Fragment key={item.href}>
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage>{item.label}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <Link href={item.href}>{item.label}</Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!isLast && <BreadcrumbSeparator />}
              </Fragment>
            )
          })}
        </BreadcrumbList>
      </Breadcrumb>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.label,
            item: new URL(item.href, siteConfig.url).toString(),
          })),
        }}
      />
    </>
  )
}
