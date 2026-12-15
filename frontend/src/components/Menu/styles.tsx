import styled, { keyframes } from 'styled-components'

const pop = keyframes`
  from { opacity: 0; transform: translateY(-4px) scaleY(0.96); }
  to { opacity: 1; transform: none; }
`

export const Root = styled.div`
  position: relative;
`

export const Trigger = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(2.5)};
  padding: ${({ theme }) => theme.space(1)} ${({ theme }) => theme.space(2)} ${({ theme }) => theme.space(1)} ${({ theme }) => theme.space(1)};
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: transparent;
  text-align: left;
  transition:
    background ${({ theme }) => theme.motion.base},
    border-color ${({ theme }) => theme.motion.base};

  &:hover,
  &[aria-expanded='true'] {
    background: ${({ theme }) => theme.colors.surfaceAlt};
    border-color: ${({ theme }) => theme.colors.line};
  }
  .chev {
    color: ${({ theme }) => theme.colors.muted};
    transition: transform ${({ theme }) => theme.motion.base};
  }
  &[aria-expanded='true'] .chev {
    transform: rotate(180deg);
  }
`

/** Painel flutuante: entra em 120 ms (escala vertical .96 + 4 px). */
export const Panel = styled.div`
  position: absolute;
  right: 0;
  top: calc(100% + 6px);
  z-index: 60;
  min-width: 232px;
  padding: ${({ theme }) => theme.space(1.5)};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.overlay};
  transform-origin: top right;
  animation: ${pop} 120ms cubic-bezier(0.23, 1, 0.32, 1);

  .header {
    padding: ${({ theme }) => theme.space(2.5)} ${({ theme }) => theme.space(3)};
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
    margin-bottom: ${({ theme }) => theme.space(1.5)};
  }
`

export const Item = styled.button<{ $danger?: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(2.5)};
  width: 100%;
  height: 36px;
  padding: 0 ${({ theme }) => theme.space(3)};
  border: 0;
  border-radius: ${({ theme }) => theme.radius.md};
  background: transparent;
  color: ${({ theme, $danger }) => ($danger ? theme.colors.dangerInk : theme.colors.ink)};
  font-weight: 500;
  text-align: left;
  transition: background ${({ theme }) => theme.motion.fast};

  &:hover,
  &:focus-visible {
    outline: none;
    background: ${({ theme, $danger }) => ($danger ? theme.colors.dangerBg : theme.colors.surfaceAlt)};
  }
  svg {
    width: 16px;
    height: 16px;
    color: ${({ theme, $danger }) => ($danger ? 'inherit' : theme.colors.muted)};
  }
`
