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
  const groups = item.groups ?? []

  return (
    <NavigationMenuItem>
      {groups.length > 0 ? (
        <>
          <NavigationMenuTrigger className="bg-transparent text-[0.95rem]">
            {item.label}
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-max max-w-[min(48rem,90vw)] grid-flow-col gap-8 p-5">
              {groups.map((group) => (
                <div key={group.title} className="grid content-start gap-3">
                  <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                    {group.title}
                  </p>
                  <ul className="grid w-64 gap-0.5">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <NavigationMenuLink asChild>
                          <Link href={link.href} className="py-2">
                            {link.label}
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="border-t border-border px-5 py-3">
              <NavigationMenuLink asChild>
                <Link href={item.href} className="font-medium text-primary">
                  Усі розділи: {item.label.toLowerCase()} →
                </Link>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </>
      ) : (
        <NavigationMenuLink
          asChild
          className={navigationMenuTriggerStyle({ className: "bg-transparent text-[0.95rem]" })}
        >
          <Link href={item.href}>{item.label}</Link>
        </NavigationMenuLink>
      )}
    </NavigationMenuItem>
  )
}
