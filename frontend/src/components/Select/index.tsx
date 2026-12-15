import { forwardRef } from 'react'
import { Field } from '../Field'
import { StyledSelect } from './styles'
import type { SelectProps } from './types'

/**
 * Select nativo estilizado: mantém o seletor do sistema operacional no celular
 * e o suporte completo a teclado e leitores de tela.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, hint, error, options, placeholder, ...rest },
  ref,
) {
  return (
    <Field label={label} hint={hint} error={error}>
      {({ id, describedBy }) => (
        <StyledSelect
          {...rest}
          ref={ref}
          id={id}
          $invalid={!!error}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </StyledSelect>
      )}
    </Field>
  )
})
