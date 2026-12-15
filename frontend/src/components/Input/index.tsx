import { forwardRef } from 'react'
import { Field } from '../Field'
import { Box, StyledInput } from './styles'
import type { InputProps } from './types'

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, leading, trailing, ...rest },
  ref,
) {
  return (
    <Field label={label} hint={hint} error={error}>
      {({ id, describedBy }) => (
        <Box>
          {leading && <span className="lead">{leading}</span>}
          <StyledInput
            {...rest}
            ref={ref}
            id={id}
            $invalid={!!error}
            $lead={!!leading}
            $trail={!!trailing}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
          />
          {trailing && <span className="trail">{trailing}</span>}
        </Box>
      )}
    </Field>
  )
})
