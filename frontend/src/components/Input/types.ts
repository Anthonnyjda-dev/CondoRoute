import type { InputHTMLAttributes, ReactNode } from 'react'
import type { FieldChrome } from '../Field/types'

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'>,
    FieldChrome {
  /** Ícone à esquerda dentro do campo. */
  leading?: ReactNode
  /** Elemento à direita dentro do campo (ex.: botão de mostrar senha). */
  trailing?: ReactNode
}
