import { forwardRef } from 'react'
import { Field } from '../Field'
import { StyledInput } from './styles'
import type { InputProps } from './types'

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, ...rest },
  ref,
) {
  return (
    <Field label={label} hint={hint} error={error}>
      {({ id, describedBy }) => (
        <StyledInput
          {...rest}
          ref={ref}
          id={id}
          $invalid={!!error}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        />
      )}
    </Field>
  )
})
