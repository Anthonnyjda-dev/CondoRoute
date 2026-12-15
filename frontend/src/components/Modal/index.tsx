import { Dialog } from 'primereact/dialog'
import { Body, Footer } from './styles'
import type { ModalProps } from './types'

/**
 * Diálogo modal sobre o Dialog do PrimeReact (foco preso, Esc para fechar,
 * rolagem do fundo bloqueada). Aparência definida em `GlobalStyle`.
 */
export function Modal({ open, title, onClose, children, footer, width = 480 }: ModalProps) {
  return (
    <Dialog
      visible={open}
      onHide={onClose}
      header={title}
      modal
      draggable={false}
      resizable={false}
      dismissableMask
      blockScroll
      style={{ width: `min(${width}px, 92vw)` }}
      footer={footer ? <Footer>{footer}</Footer> : undefined}
    >
      <Body>{children}</Body>
    </Dialog>
  )
}
