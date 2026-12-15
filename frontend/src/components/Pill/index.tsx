import { PillRoot } from './styles'
import type { PillProps } from './types'

export function Pill({ tone = 'neutral', icon, dot, children }: PillProps) {
  return (
    <PillRoot $tone={tone}>
      {dot ? <span className="dot" aria-hidden="true" /> : icon}
      {children}
    </PillRoot>
  )
}
