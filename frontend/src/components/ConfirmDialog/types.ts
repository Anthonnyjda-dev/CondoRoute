import type { ReactNode } from 'react'
import type { Intent } from '../Button/types'

export interface ConfirmDialogProps {
  open: boolean
  title: string
  children: ReactNode
  confirmLabel: string
  cancelLabel?: string
  /** Intenção do botão de confirmar (define cor e ícone); padrão `save`. */
  intent?: Intent
  /** `danger` usa o botão vermelho sólido para ações irreversíveis. */
  tone?: 'default' | 'danger'
  loading?: boolean
  onConfirm: () => void
  onCancel: () => void
}
