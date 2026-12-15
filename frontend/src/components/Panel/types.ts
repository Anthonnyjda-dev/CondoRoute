import type { ReactNode } from 'react'

export interface PanelProps {
  title?: string
  description?: string
  /** Conteúdo à direita do título (contadores, links). */
  aside?: ReactNode
  /** Remove o padding interno (tabelas que vão de borda a borda). */
  flush?: boolean
  headingLevel?: 2 | 3
  className?: string
  children?: ReactNode
}
