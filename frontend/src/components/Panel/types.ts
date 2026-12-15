import type { ReactNode } from 'react'

export interface PanelProps {
  title?: string
  subtitle?: string
  /** Conteúdo à direita do título (contadores, links, botões). */
  aside?: ReactNode
  /** Corpo sem padding (tabelas e listas de borda a borda). */
  flush?: boolean
  /** Rodapé do cartão (paginação, ações). */
  footer?: ReactNode
  headingLevel?: 2 | 3
  className?: string
  children?: ReactNode
}
