import styled, { css } from 'styled-components'
import type { ButtonSize } from './types'

export type Tone = 'primary' | 'save' | 'accent' | 'danger' | 'dangerSolid' | 'neutral' | 'ghost'

interface StyleProps {
  $tone: Tone
  $size: ButtonSize
  $full?: boolean
  $iconOnly?: boolean
  $collapse?: boolean
}

const tones = {
  primary: css`
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primaryInk};
    box-shadow: ${({ theme }) => theme.shadow.sm};
    &:hover:not(:disabled) { background: ${({ theme }) => theme.colors.primaryHover}; }
  `,
  save: css`
    background: ${({ theme }) => theme.colors.save};
    color: ${({ theme }) => theme.colors.saveInk};
    box-shadow: ${({ theme }) => theme.shadow.sm};
    &:hover:not(:disabled) { background: ${({ theme }) => theme.colors.saveHover}; }
  `,
  accent: css`
    background: ${({ theme }) => theme.colors.accentBg};
    color: ${({ theme }) => theme.colors.accentInk};
    border-color: ${({ theme }) => theme.colors.accentLine};
    &:hover:not(:disabled) { background: ${({ theme }) => theme.colors.accentHover}; }
  `,
  danger: css`
    background: ${({ theme }) => theme.colors.dangerBg};
    color: ${({ theme }) => theme.colors.dangerInk};
    border-color: ${({ theme }) => theme.colors.dangerLine};
    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.danger};
      border-color: ${({ theme }) => theme.colors.danger};
      color: #ffffff;
    }
  `,
  dangerSolid: css`
    background: ${({ theme }) => theme.colors.danger};
    color: #ffffff;
    box-shadow: ${({ theme }) => theme.shadow.sm};
    &:hover:not(:disabled) { background: ${({ theme }) => theme.colors.dangerHover}; }
  `,
  neutral: css`
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink};
    border-color: ${({ theme }) => theme.colors.border};
    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.surfaceAlt};
      border-color: ${({ theme }) => theme.colors.borderStrong};
    }
  `,
  ghost: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.muted};
    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.surfaceAlt};
      color: ${({ theme }) => theme.colors.ink};
    }
  `,
}

const heights = { sm: 'sm', md: 'md', lg: 'lg' } as const

/** Estilo único para <Button>, <LinkButton> e <AnchorButton>. */
export const buttonStyles = css<StyleProps>`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space(2)};
  height: ${({ theme, $size }) => theme.control[heights[$size]]};
  min-width: ${({ theme, $size, $iconOnly }) => ($iconOnly ? theme.control[heights[$size]] : '0')};
  padding: 0 ${({ theme, $size, $iconOnly }) =>
    $iconOnly ? '0' : $size === 'sm' ? theme.space(3) : theme.space(4)};
  width: ${({ $full }) => ($full ? '100%' : 'auto')};
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radius.md};
  font-size: ${({ $size }) => ($size === 'sm' ? '13px' : '14px')};
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  text-decoration: none;
  user-select: none;
  transition:
    background ${({ theme }) => theme.motion.base},
    border-color ${({ theme }) => theme.motion.base},
    color ${({ theme }) => theme.motion.base},
    box-shadow ${({ theme }) => theme.motion.fast},
    transform ${({ theme }) => theme.motion.fast};
  ${({ $tone }) => tones[$tone]}

  &:hover {
    text-decoration: none;
  }
  /* Pressionado: desce 1px e afunda a sombra (feedback tátil). */
  &:active:not(:disabled):not([aria-disabled='true']) {
    transform: translateY(1px);
    box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.18);
  }
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 2px;
  }
  &:disabled,
  &[aria-disabled='true'] {
    opacity: 0.5;
    cursor: not-allowed;
    box-shadow: none;
  }
  &[aria-busy='true'] {
    cursor: progress;
  }

  .icon {
    display: inline-flex;
    flex-shrink: 0;
    width: ${({ $size }) => ($size === 'lg' ? '18px' : '16px')};
    height: ${({ $size }) => ($size === 'lg' ? '18px' : '16px')};
  }
  .icon svg {
    width: 100%;
    height: 100%;
  }

  ${({ $collapse, $iconOnly, theme }) =>
    $collapse && !$iconOnly
      ? css`
          @media (max-width: ${theme.bp.sm}) {
            .label {
              display: none;
            }
            padding: 0;
            min-width: ${theme.control.md};
          }
        `
      : ''}
`

export const StyledButton = styled.button<StyleProps>`
  ${buttonStyles}
`
