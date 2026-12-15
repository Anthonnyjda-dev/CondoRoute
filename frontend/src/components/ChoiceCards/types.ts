import type { LucideIcon } from 'lucide-react'

export interface Choice {
  value: string
  title: string
  description?: string
  icon?: LucideIcon
}

export interface ChoiceCardsProps {
  legend: string
  name: string
  value: string
  options: Choice[]
  onChange: (value: string) => void
  /** Colunas em telas largas (as opções empilham no celular). */
  columns?: number
}
