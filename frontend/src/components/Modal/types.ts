import type { ReactNode } from 'react'

export interface ModalProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  /** Botões de ação, alinhados à direita no rodapé. */
  footer?: ReactNode
  /** Largura máxima em px (limitada a 92vw). */
  width?: number
}
