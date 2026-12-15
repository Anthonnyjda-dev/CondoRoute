import type { ReactNode } from 'react'

export interface TableProps<T extends object> {
  rows: T[]
  /** Texto exibido quando não há linhas. */
  emptyText: string
  /** Colunas (`<Column />`). */
  children: ReactNode
  /** Nome acessível da tabela. */
  label: string
}
