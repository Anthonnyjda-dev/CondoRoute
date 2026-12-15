import type { ReactNode } from 'react'

export type PillTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info'

export interface PillProps {
  tone?: PillTone
  /** Ícone à esquerda (use `dot` para um ponto de status). */
  icon?: ReactNode
  dot?: boolean
  children: ReactNode
}
