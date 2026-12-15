import styled from 'styled-components'
import type { PillTone } from './types'

const palette = {
  neutral: { bg: 'surfaceAlt', ink: 'muted', line: 'line' },
  success: { bg: 'successBg', ink: 'successInk', line: 'accentLine' },
  warning: { bg: 'warningBg', ink: 'warningInk', line: 'warningLine' },
  danger: { bg: 'dangerBg', ink: 'dangerInk', line: 'dangerLine' },
  info: { bg: 'infoBg', ink: 'infoInk', line: 'line' },
} as const

/** Etiqueta de status. A cor nunca é o único sinal: o texto sempre descreve. */
export const PillRoot = styled.span<{ $tone: PillTone }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(1.5)};
  height: 24px;
  padding: 0 ${({ theme }) => theme.space(2.5)};
  border-radius: ${({ theme }) => theme.radius.md};
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  background: ${({ theme, $tone }) => theme.colors[palette[$tone].bg]};
  color: ${({ theme, $tone }) => theme.colors[palette[$tone].ink]};
  border: 1px solid ${({ theme, $tone }) => theme.colors[palette[$tone].line]};

  svg {
    width: 13px;
    height: 13px;
  }
  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`
