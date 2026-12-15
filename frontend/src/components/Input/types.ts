import type { InputHTMLAttributes } from 'react'
import type { FieldChrome } from '../Field/types'

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'>,
    FieldChrome {}
