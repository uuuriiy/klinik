import type { ComponentProps } from "react"

import { cn } from "@/shared/lib/utils"

/** Long-form typography for articles, policies and CMS rich text. */
export function Prose({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "max-w-[68ch] text-lg leading-relaxed text-foreground/90",
        "[&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:font-medium [&_h2]:text-foreground",
        "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-2xl [&_h3]:font-medium [&_h3]:text-foreground",
        "[&_p]:mb-5 [&_strong]:font-semibold [&_strong]:text-foreground",
        "[&_li]:mb-2 [&_li]:pl-1 [&_ol]:mb-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6",
        "[&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4",
        "[&_blockquote]:my-8 [&_blockquote]:border-l-2 [&_blockquote]:border-clay [&_blockquote]:pl-6 [&_blockquote]:font-heading [&_blockquote]:text-2xl [&_blockquote]:text-foreground",
        "[&>:first-child]:mt-0",
        className,
      )}
      {...props}
    />
  )
}
