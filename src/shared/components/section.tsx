import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentProps } from "react"

import { cn } from "@/shared/lib/utils"

import { Container } from "./container"

const sectionVariants = cva("scroll-mt-24", {
  variants: {
    tone: {
      paper: "bg-background text-foreground",
      sand: "bg-sand text-foreground",
      forest: "dark-surface bg-forest text-forest-foreground",
    },
    spacing: {
      default: "py-16 md:py-24",
      compact: "py-10 md:py-14",
      none: "",
    },
  },
  defaultVariants: { tone: "paper", spacing: "default" },
})

type SectionProps = ComponentProps<"section"> &
  VariantProps<typeof sectionVariants> & {
    /** Wrap children in the page container (default). */
    contained?: boolean
  }

/** Vertical page section. `tone="forest"` is the single dark band a page may use. */
export function Section({
  tone,
  spacing,
  contained = true,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn(sectionVariants({ tone, spacing }), className)} {...props}>
      {contained ? <Container>{children}</Container> : children}
    </section>
  )
}
