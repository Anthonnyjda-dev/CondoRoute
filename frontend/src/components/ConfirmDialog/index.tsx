import { Button } from '../Button'
import { Modal } from '../Modal'
import type { ConfirmDialogProps } from './types'

/** Substitui o `window.confirm()` do navegador por um diálogo acessível. */
export function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel,
  cancelLabel = 'Cancelar',
  intent,
  tone = 'default',
  loading,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const danger = tone === 'danger'
  return (
    <Modal
      open={open}
      title={title}
      onClose={onCancel}
      width={440}
      footer={
        <>
          <Button intent="cancel" onClick={onCancel} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button
            intent={intent ?? (danger ? 'delete' : 'approve')}
            solid={danger}
            onClick={onConfirm}
            loading={loading}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {children}
    </Modal>
  )
}
