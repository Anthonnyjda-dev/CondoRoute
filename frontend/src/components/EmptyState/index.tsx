import { AlertCircle, Inbox, SearchX } from 'lucide-react'
import { EmptyRoot } from './styles'
import type { EmptyStateProps } from './types'

const defaults = { empty: Inbox, search: SearchX, error: AlertCircle }

/** Estado vazio, sem resultados ou de erro: ícone, título, texto e ação. */
export function EmptyState({ title, icon, kind = 'empty', children, action, bare }: EmptyStateProps) {
  const Icon = icon ?? defaults[kind]
  return (
    <EmptyRoot $bare={bare} $error={kind === 'error'} role={kind === 'error' ? 'alert' : undefined}>
      <span className="badge">
        <Icon aria-hidden="true" />
      </span>
      <strong>{title}</strong>
      {children && <p>{children}</p>}
      {action && <div className="action">{action}</div>}
    </EmptyRoot>
  )
}
