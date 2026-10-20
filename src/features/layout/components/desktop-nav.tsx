import { NavigationMenu, NavigationMenuList } from "@/shared/ui/navigation-menu"

import type { NavItem } from "../model/navigation"
import { DesktopNavItem } from "./desktop-nav-item"

interface DesktopNavProps {
  items: NavItem[]
}

export function DesktopNav({ items }: DesktopNavProps) {
  return (
    <NavigationMenu aria-label="Головне меню" className="hidden lg:flex">
      <NavigationMenuList>
        {items.map((item) => (
          <DesktopNavItem key={item.href} item={item} />
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}
