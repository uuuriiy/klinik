export interface NavLink {
  label: string
  href: string
}

export interface NavGroup {
  title: string
  links: NavLink[]
}

export interface NavItem extends NavLink {
  /** Columns of the dropdown (mega menu); a plain link when absent. */
  groups?: NavGroup[]
}
