import type { ReactNode } from 'react'
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from 'lucide-react'
import { NoticeRoot } from './styles'

export type NoticeTone = 'info' | 'warning' | 'danger' | 'success'

const icons = {
  info: Info,
  warning: AlertTriangle,
  danger: AlertCircle,
  success: CheckCircle2,
}

interface NoticeProps {
  tone?: NoticeTone
  children: ReactNode
}

/** Aviso em linha. `danger` é anunciado imediatamente por leitores de tela. */
export function Notice({ tone = 'info', children }: NoticeProps) {
  const Icon = icons[tone]
  return (
    <NoticeRoot $tone={tone} role={tone === 'danger' ? 'alert' : undefined}>
      <Icon size={16} aria-hidden="true" />
      <div>{children}</div>
    </NoticeRoot>
  )
}
