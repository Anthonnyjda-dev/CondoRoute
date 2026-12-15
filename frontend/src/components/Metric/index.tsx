import { Chip, MetricRoot } from './styles'
import type { MetricProps } from './types'

export { MetricGrid } from './styles'

/** KPI: rótulo + ícone tingido, valor grande e nota. */
export function Metric({ label, value, note, icon: Icon, tone = 'teal' }: MetricProps) {
  return (
    <MetricRoot>
      <div className="top">
        <span className="label">{label}</span>
        {Icon && (
          <Chip $tone={tone}>
            <Icon aria-hidden="true" />
          </Chip>
        )}
      </div>
      <strong className="value">{value}</strong>
      {note && <span className="note">{note}</span>}
    </MetricRoot>
  )
}
