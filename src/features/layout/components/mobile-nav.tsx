import { MenuIcon } from "lucide-react"
import Link from "next/link"

import { siteConfig } from "@/shared/config/site"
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
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-sm">
        <SheetHeader>
          <SheetTitle>Меню</SheetTitle>
        </SheetHeader>
        <nav aria-label="Мобільне меню" className="px-4 pb-6">
          <ul className="grid gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <SheetClose asChild>
                  <Link
                    href={item.href}
                    className="block rounded-lg px-3 py-2.5 font-medium hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                </SheetClose>
                {!!item.children?.length && (
                  <ul className="ml-3 grid gap-0.5 border-l border-border pl-3">
                    {item.children
                      .filter((child) => child.href !== item.href)
                      .map((child) => (
                        <li key={child.href}>
                          <SheetClose asChild>
                            <Link
                              href={child.href}
                              className="block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted"
                            >
                              {child.label}
                            </Link>
                          </SheetClose>
                        </li>
                      ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-2">
            <SheetClose asChild>
              <Button asChild size="lg">
                <Link href={siteConfig.booking.href}>Записатися на прийом</Link>
              </Button>
            </SheetClose>
            <Button asChild size="lg" variant="outline">
              <a href={siteConfig.phone.href}>{siteConfig.phone.display}</a>
            </Button>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
