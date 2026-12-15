import { SpinnerRing } from './styles'
import type { SpinnerProps } from './types'

export function Spinner({ size = 20, label = 'Carregando' }: SpinnerProps) {
  return (
    <SpinnerRing
      $size={size}
      role={label ? 'status' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    />
  )
}
