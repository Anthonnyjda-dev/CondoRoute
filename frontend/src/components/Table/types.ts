import type { ReactNode } from 'react'

export interface TableProps<T extends object> {
  rows: T[]
  /** Título exibido quando não há linhas. */
  emptyText: string
  /** Texto de apoio do estado vazio. */
  emptyHint?: ReactNode
  /** Colunas (`<Column />`). */
  children: ReactNode
  /** Nome acessível da tabela. */
  label: string
}
