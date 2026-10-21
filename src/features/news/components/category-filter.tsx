import Link from "next/link"

import { cn } from "@/shared/lib/utils"

import { categoryHref } from "../lib/routes"
import { ARTICLE_CATEGORIES, type ArticleCategory } from "../model/types"

interface CategoryFilterProps {
  active?: ArticleCategory
}

const CATEGORY_ENTRIES = Object.entries(ARTICLE_CATEGORIES) as [ArticleCategory, string][]

/** Category tabs as real links — every filter state is a shareable, indexable URL. */
export function CategoryFilter({ active }: CategoryFilterProps) {
  const links = [
    { label: "Усі", href: "/news", isActive: !active },
    ...CATEGORY_ENTRIES.map(([category, label]) => ({
      label,
      href: categoryHref(category),
      isActive: active === category,
    })),
  ]

  return (
    <nav aria-label="Категорії новин">
      <ul className="flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={link.isActive ? "page" : undefined}
              className={cn(
                "inline-flex h-10 items-center rounded-full border border-border bg-card px-4 text-sm font-medium transition-colors hover:border-primary",
                link.isActive && "border-primary bg-primary text-primary-foreground",
              )}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
