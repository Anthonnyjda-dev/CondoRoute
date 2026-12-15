import { MetricRoot } from './styles'
import type { MetricProps } from './types'

export { MetricGrid } from './styles'

export function Metric({ label, value, note }: MetricProps) {
  return (
    <MetricRoot>
      <span>{label}</span>
      <strong>{value}</strong>
      {note && <small>{note}</small>}
    </MetricRoot>
  )
}
