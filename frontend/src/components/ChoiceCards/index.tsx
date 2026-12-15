import { Card, Group } from './styles'
import type { ChoiceCardsProps } from './types'

export type { Choice } from './types'

/** Escolha única em cartões (login: Admin/Porteiro; portaria: origem). */
export function ChoiceCards({ legend, name, value, options, onChange, columns = 2 }: ChoiceCardsProps) {
  return (
    <Group $cols={columns}>
      <legend>{legend}</legend>
      {options.map(({ value: v, title, description, icon: Icon }) => (
        <Card key={v}>
          <input
            type="radio"
            name={name}
            value={v}
            checked={value === v}
            onChange={() => onChange(v)}
          />
          {Icon && (
            <span className="icon">
              <Icon aria-hidden="true" />
            </span>
          )}
          <span className="text">
            <strong>{title}</strong>
            {description && <small>{description}</small>}
          </span>
        </Card>
      ))}
    </Group>
  )
}
