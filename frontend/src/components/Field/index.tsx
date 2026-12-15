import { useId, type ReactNode } from 'react'
import { ErrorText, FieldWrap, Hint, Label } from './styles'
import type { FieldChrome } from './types'

interface FieldProps extends FieldChrome {
  children: (ids: { id: string; describedBy?: string }) => ReactNode
}

/** Rótulo, dica e erro associados ao controle por `id` e `aria-describedby`. */
export function Field({ label, hint, error, children }: FieldProps) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined
  return (
    <FieldWrap>
      <Label htmlFor={id}>{label}</Label>
      {children({ id, describedBy })}
      {error && <ErrorText id={errorId}>{error}</ErrorText>}
      {hint && <Hint id={hintId}>{hint}</Hint>}
    </FieldWrap>
  )
}

export type { FieldChrome }
