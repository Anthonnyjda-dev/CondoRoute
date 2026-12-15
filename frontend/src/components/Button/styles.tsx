import styled, { css } from 'styled-components'
import type { ButtonSize, ButtonVariant } from './types'

interface StyleProps {
  $variant: ButtonVariant
  $size: ButtonSize
  $full?: boolean
}

const variants = {
  primary: css`
    background: ${({ theme }) => theme.colors.green};
    color: ${({ theme }) => theme.colors.onGreen};
    &:hover:not(:disabled) {
      background: color-mix(in srgb, ${({ theme }) => theme.colors.green} 86%, #000);
    }
  `,
  secondary: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.ink};
    border-color: ${({ theme }) => theme.colors.border};
    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.surfaceAlt};
    }
  `,
  danger: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.dangerInk};
    border-color: ${({ theme }) => theme.colors.danger};
    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.dangerBg};
    }
  `,
  dangerSolid: css`
    background: ${({ theme }) => theme.colors.danger};
    color: #ffffff;
    &:hover:not(:disabled) {
      background: color-mix(in srgb, ${({ theme }) => theme.colors.danger} 86%, #000);
    }
  `,
  inverse: css`
    background: #ffffff;
    color: #063e39;
    &:hover:not(:disabled) {
      background: #e7f8ef;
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

const sizes = {
  md: css`
    min-height: 40px;
    padding: 0 ${({ theme }) => theme.space(4)};
    font-size: 14px;
  `,
  sm: css`
    min-height: 32px;
    padding: 0 ${({ theme }) => theme.space(3)};
    font-size: 13px;
  `,
}

/** Estilo compartilhado por <Button> e <LinkButton>. */
export const buttonStyles = css<StyleProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space(2)};
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radius.md};
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  text-decoration: none;
  transition:
    background ${({ theme }) => theme.motion.fast},
    border-color ${({ theme }) => theme.motion.fast},
    color ${({ theme }) => theme.motion.fast};
  width: ${({ $full }) => ($full ? '100%' : 'auto')};
  ${({ $variant }) => variants[$variant]}
  ${({ $size }) => sizes[$size]}

  &:hover {
    text-decoration: none;
  }
  &:disabled,
  &[aria-disabled='true'] {
    opacity: 0.55;
    cursor: not-allowed;
    pointer-events: none;
  }
  svg {
    flex-shrink: 0;
  }
`

export const StyledButton = styled.button<StyleProps>`
  ${buttonStyles}
`
