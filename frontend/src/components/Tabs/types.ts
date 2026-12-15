import type { LucideIcon } from 'lucide-react'

export interface TabItem {
  id: string
  label: string
  count?: number
  icon?: LucideIcon
}

export interface TabsProps {
  items: TabItem[]
  value: string
  onChange: (id: string) => void
  label: string
}
