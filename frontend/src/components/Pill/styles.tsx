import styled from 'styled-components'
import type { PillTone } from './types'

const palette = {
  neutral: { bg: 'surfaceAlt', ink: 'muted', line: 'line' },
  success: { bg: 'successBg', ink: 'successInk', line: 'line' },
  warning: { bg: 'warningBg', ink: 'warningInk', line: 'warningLine' },
} as const

/** Etiqueta de status. A cor nunca é o único sinal: o texto sempre descreve. */
export const PillRoot = styled.span<{ $tone: PillTone }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(1.5)};
  padding: 2px ${({ theme }) => theme.space(2.5)};
  border-radius: ${({ theme }) => theme.radius.pill};
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  background: ${({ theme, $tone }) => theme.colors[palette[$tone].bg]};
  color: ${({ theme, $tone }) => theme.colors[palette[$tone].ink]};
  border: 1px solid ${({ theme, $tone }) => theme.colors[palette[$tone].line]};
`
