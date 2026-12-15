import styled from 'styled-components'

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space(3)};
  padding: ${({ theme }) => theme.space(3)} ${({ theme }) => theme.space(5)};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.muted};

  .info b {
    color: ${({ theme }) => theme.colors.ink};
    font-variant-numeric: tabular-nums;
  }
  .controls {
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.space(1)};
  }
  .compact {
    display: none;
    padding: 0 ${({ theme }) => theme.space(2)};
    font-variant-numeric: tabular-nums;
  }

  /* Celular: só anterior / "Página x de y" / próxima. */
  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    justify-content: center;
    padding: ${({ theme }) => theme.space(3)} ${({ theme }) => theme.space(4)};

    .info {
      width: 100%;
      text-align: center;
    }
    .num,
    .gap {
      display: none;
    }
    .compact {
      display: inline;
    }
  }
`

export const PageButton = styled.button`
  display: inline-grid;
  place-items: center;
  min-width: ${({ theme }) => theme.control.sm};
  height: ${({ theme }) => theme.control.sm};
  padding: 0 ${({ theme }) => theme.space(2)};
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radius.md};
  background: transparent;
  color: ${({ theme }) => theme.colors.ink};
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  transition:
    background ${({ theme }) => theme.motion.base},
    color ${({ theme }) => theme.motion.base},
    border-color ${({ theme }) => theme.motion.base},
    transform ${({ theme }) => theme.motion.fast};

  &:hover:not(:disabled):not([aria-current='page']) {
    background: ${({ theme }) => theme.colors.surfaceAlt};
    border-color: ${({ theme }) => theme.colors.border};
  }
  &:active:not(:disabled) {
    transform: translateY(1px);
  }
  &[aria-current='page'] {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primaryInk};
    box-shadow: ${({ theme }) => theme.shadow.sm};
  }
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
  &.step {
    gap: ${({ theme }) => theme.space(1.5)};
    border-color: ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.surface};
    display: inline-flex;
    align-items: center;
    padding: 0 ${({ theme }) => theme.space(3)};
  }
  svg {
    width: 16px;
    height: 16px;
  }
  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    &.step .text {
      display: none;
    }
    &.step {
      padding: 0;
      min-width: ${({ theme }) => theme.control.md};
      height: ${({ theme }) => theme.control.md};
      justify-content: center;
    }
  }
`

export const Gap = styled.span`
  display: inline-grid;
  place-items: center;
  min-width: 24px;
  color: ${({ theme }) => theme.colors.muted};
`
