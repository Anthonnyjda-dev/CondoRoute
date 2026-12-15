import type { LucideIcon } from 'lucide-react'

export type MetricTone = 'green' | 'teal' | 'info' | 'warning'

export interface MetricProps {
  label: string
  value: number | string
  note?: string
  icon?: LucideIcon
  tone?: MetricTone
}
