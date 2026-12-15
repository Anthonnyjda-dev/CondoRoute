import type { ReactElement } from 'react'

export type TooltipSide = 'top' | 'bottom' | 'left' | 'right'

export interface TooltipProps {
  label: string
  side?: TooltipSide
  /** Não exibe (ex.: sidebar expandida, onde o texto já está visível). */
  disabled?: boolean
  /** Faz o invólucro ocupar a largura toda (itens de lista). */
  block?: boolean
  children: ReactElement
}
