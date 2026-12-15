import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export interface MenuItem {
  id: string
  label: string
  icon?: LucideIcon
  onSelect: () => void
  danger?: boolean
}

export interface MenuProps {
  /** Nome acessível do botão que abre o menu. */
  label: string
  /** Conteúdo do botão (avatar + nome, ícone...). */
  trigger: ReactNode
  /** Bloco informativo no topo (dados da conta). */
  header?: ReactNode
  items: MenuItem[]
}
