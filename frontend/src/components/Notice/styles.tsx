import styled from 'styled-components'
import type { NoticeTone } from '.'

const palette = {
  info: { bg: 'surfaceAlt', ink: 'ink', line: 'line' },
  warning: { bg: 'warningBg', ink: 'warningInk', line: 'warningLine' },
  danger: { bg: 'dangerBg', ink: 'dangerInk', line: 'danger' },
  success: { bg: 'successBg', ink: 'successInk', line: 'line' },
} as const

export const NoticeRoot = styled.div<{ $tone: NoticeTone }>`
  display: flex;
  gap: ${({ theme }) => theme.space(2.5)};
  align-items: flex-start;
  padding: ${({ theme }) => theme.space(3)} ${({ theme }) => theme.space(3.5)};
  border-radius: ${({ theme }) => theme.radius.md};
  font-size: 13px;
  line-height: 1.55;
  background: ${({ theme, $tone }) => theme.colors[palette[$tone].bg]};
  color: ${({ theme, $tone }) => theme.colors[palette[$tone].ink]};
  border: 1px solid ${({ theme, $tone }) => theme.colors[palette[$tone].line]};

  svg {
    margin-top: 2px;
    flex-shrink: 0;
  }
`
