import { MenuIcon } from "lucide-react"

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
import { MobileNavSection } from "./mobile-nav-section"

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
                <MobileNavSection item={item} />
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
