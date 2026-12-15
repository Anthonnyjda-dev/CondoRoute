import { EmptyRoot } from './styles'
import type { EmptyStateProps } from './types'

export function EmptyState({ title, children, action }: EmptyStateProps) {
  return (
    <EmptyRoot>
      <strong>{title}</strong>
      {children && <p>{children}</p>}
      {action}
    </EmptyRoot>
  )
}
