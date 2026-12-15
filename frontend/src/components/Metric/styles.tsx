import styled from 'styled-components'
import type { MetricTone } from './types'

const chip = {
  green: { bg: 'successBg', ink: 'successInk' },
  teal: { bg: 'accentBg', ink: 'accentInk' },
  info: { bg: 'infoBg', ink: 'infoInk' },
  warning: { bg: 'warningBg', ink: 'warningInk' },
} as const

export const MetricRoot = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  padding: ${({ theme }) => theme.space(5)};
  display: grid;
  gap: ${({ theme }) => theme.space(1)};
  transition:
    border-color ${({ theme }) => theme.motion.base},
    transform ${({ theme }) => theme.motion.base};

  &:hover {
    border-color: ${({ theme }) => theme.colors.border};
  }

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${({ theme }) => theme.space(3)};
  }
  .label {
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.muted};
  }
  .value {
    margin-top: ${({ theme }) => theme.space(2)};
    font-size: 30px;
    font-weight: 750;
    line-height: 1.1;
    letter-spacing: -1px;
    font-variant-numeric: tabular-nums;
  }
  .note {
    font-size: 12.5px;
    color: ${({ theme }) => theme.colors.muted};
  }
`

export const Chip = styled.span<{ $tone: MetricTone }>`
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme, $tone }) => theme.colors[chip[$tone].bg]};
  color: ${({ theme, $tone }) => theme.colors[chip[$tone].ink]};

  svg {
    width: 18px;
    height: 18px;
  }
`

export const MetricGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: ${({ theme }) => theme.space(4)};
  margin-bottom: ${({ theme }) => theme.space(5)};

  /* Celular: duas colunas e cartões mais baixos. */
  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${({ theme }) => theme.space(3)};

    ${MetricRoot} {
      padding: ${({ theme }) => theme.space(3.5)};
    }
    .value {
      font-size: 24px;
    }
  }
`
