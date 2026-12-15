import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  /** Prefixos de rota que mantêm o item destacado. */
  match: string[]
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export interface SidebarProps {
  groups: NavGroup[]
  pathname: string
}
