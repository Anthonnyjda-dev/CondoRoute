import styled from 'styled-components'

export const List = styled.div`
  position: relative;
  display: flex;
  gap: ${({ theme }) => theme.space(1)};
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
  overflow-x: auto;
`

/** Barra deslizante sob a aba ativa (posição medida em runtime). */
export const Indicator = styled.span`
  position: absolute;
  left: 0;
  bottom: -1px;
  height: 2px;
  border-radius: 2px;
  background: ${({ theme }) => theme.colors.primary};
  transition:
    transform ${({ theme }) => theme.motion.slow},
    width ${({ theme }) => theme.motion.slow};
`

export const Tab = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(2)};
  height: 44px;
  padding: 0 ${({ theme }) => theme.space(4)};
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.colors.muted};
  font-weight: 600;
  white-space: nowrap;
  border-radius: ${({ theme }) => theme.radius.md} ${({ theme }) => theme.radius.md} 0 0;
  transition:
    color ${({ theme }) => theme.motion.base},
    background ${({ theme }) => theme.motion.base};

  &:hover {
    color: ${({ theme }) => theme.colors.ink};
    background: ${({ theme }) => theme.colors.surfaceAlt};
  }
  &[aria-selected='true'] {
    color: ${({ theme }) => theme.colors.ink};
  }
  svg {
    width: 16px;
    height: 16px;
  }
  .count {
    min-width: 22px;
    padding: 1px 7px;
    border-radius: ${({ theme }) => theme.radius.pill};
    background: ${({ theme }) => theme.colors.sunken};
    color: ${({ theme }) => theme.colors.muted};
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    transition:
      background ${({ theme }) => theme.motion.base},
      color ${({ theme }) => theme.motion.base};
  }
  &[aria-selected='true'] .count {
    background: ${({ theme }) => theme.colors.accentBg};
    color: ${({ theme }) => theme.colors.accentInk};
  }
`
