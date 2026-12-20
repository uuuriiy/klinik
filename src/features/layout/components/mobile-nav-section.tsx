"use client"

import { ChevronDownIcon } from "lucide-react"
import Link from "next/link"
import { useId, useState } from "react"

import { cn } from "@/shared/lib/utils"
import { Button } from "@/shared/ui/button"
import { SheetClose } from "@/shared/ui/sheet"

import type { NavItem } from "../model/navigation"

interface MobileNavSectionProps {
  item: NavItem
}

/** One top-level menu entry; its sub-links fold away so the menu fits on a phone screen. */
export function MobileNavSection({ item }: MobileNavSectionProps) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const groups = item.groups ?? []
  const hasGroups = groups.length > 0

  return (
    <>
      <div className="flex items-center gap-1">
        <SheetClose asChild>
          <Link
            href={item.href}
            className="block flex-1 rounded-lg px-3 py-2.5 font-heading text-xl hover:bg-muted"
          >
            {item.label}
          </Link>
        </SheetClose>
        {hasGroups && (
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label={`Підрозділи: ${item.label}`}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => {
              setOpen(!open)
            }}
          >
            <ChevronDownIcon
              aria-hidden="true"
              className={cn("size-5 transition-transform", open && "rotate-180")}
            />
          </Button>
        )}
      </div>
      {hasGroups && (
        <div id={panelId} hidden={!open}>
          {groups.map((group) => (
            <div key={group.title} className="mt-2 mb-3 ml-3">
              <p className="px-3 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                {group.title}
              </p>
              <ul className="grid">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <SheetClose asChild>
                      <Link
                        href={link.href}
                        className="flex min-h-11 items-center rounded-lg px-3 text-foreground/80 hover:bg-muted"
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
