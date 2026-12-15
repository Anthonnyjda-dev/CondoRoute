import { PillRoot } from './styles'
import type { PillProps } from './types'

export function Pill({ tone = 'neutral', children }: PillProps) {
  return <PillRoot $tone={tone}>{children}</PillRoot>
}
