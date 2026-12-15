import type { SelectHTMLAttributes } from 'react'
import type { FieldChrome } from '../Field/types'

export interface SelectOption {
  value: string | number
  label: string
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id' | 'children'>,
    FieldChrome {
  options: SelectOption[]
  /** Primeira opção sem valor (ex.: "Usar localização atual"). */
  placeholder?: string
}
