import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export interface EmptyStateProps {
  title: string
  icon?: LucideIcon
  /** `error` anuncia como alerta; `empty` e `search` são informativos. */
  kind?: 'empty' | 'search' | 'error'
  children?: ReactNode
  action?: ReactNode
  /** Sem borda tracejada (quando já está dentro de um cartão). */
  bare?: boolean
}
