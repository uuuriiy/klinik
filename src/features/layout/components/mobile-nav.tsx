import { MenuIcon } from "lucide-react"
import Link from "next/link"

import { BookButton } from "@/shared/components/book-button"
import { CallButton } from "@/shared/components/call-button"
import { Button } from "@/shared/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/ui/sheet"

import type { NavItem } from "../model/navigation"

interface MobileNavProps {
  items: NavItem[]
}

export function MobileNav({ items }: MobileNavProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon-lg" className="lg:hidden" aria-label="Відкрити меню">
          <MenuIcon aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Меню</SheetTitle>
        </SheetHeader>
        <nav aria-label="Мобільне меню" className="px-4 pb-8">
          <ul className="grid gap-1">
            {items.map((item) => (
              <li key={item.href} className="border-b border-border py-2 last:border-none">
                <SheetClose asChild>
                  <Link
                    href={item.href}
                    className="block rounded-lg px-3 py-2.5 font-heading text-xl hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                </SheetClose>
                {(item.groups ?? []).map((group) => (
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
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-2">
            <SheetClose asChild>
              <BookButton />
            </SheetClose>
            <CallButton />
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
