import type { ReactNode } from 'react'

export interface Crumb {
  label: string
  to?: string
}

export interface PageHeaderProps {
  title: string
  subtitle?: string
  /** Ação principal da página (botão "Novo ...") à direita do título. */
  actions?: ReactNode
  breadcrumb?: Crumb[]
}
