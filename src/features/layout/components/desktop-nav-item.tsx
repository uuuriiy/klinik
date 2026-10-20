import Link from "next/link"

import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/shared/ui/navigation-menu"

import type { NavItem } from "../model/navigation"

interface DesktopNavItemProps {
  item: NavItem
}

export function DesktopNavItem({ item }: DesktopNavItemProps) {
  const children = item.children ?? []

  return (
    <NavigationMenuItem>
      {children.length > 0 ? (
        <>
          <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-72 gap-1 p-1">
              {children.map((child) => (
                <li key={child.href}>
                  <NavigationMenuLink asChild>
                    <Link href={child.href}>{child.label}</Link>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </>
      ) : (
        <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
          <Link href={item.href}>{item.label}</Link>
        </NavigationMenuLink>
      )}
    </NavigationMenuItem>
  )
}
