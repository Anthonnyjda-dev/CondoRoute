import { Link, type LinkProps } from 'react-router-dom'
import styled from 'styled-components'
import { Spinner } from '../Spinner'
import { buttonStyles, StyledButton } from './styles'
import type { ButtonProps, ButtonSize, ButtonVariant } from './types'

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth,
  loading,
  disabled,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <StyledButton
      {...rest}
      type={type}
      $variant={variant}
      $size={size}
      $full={fullWidth}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading && <Spinner size={14} label="" />}
      {children}
    </StyledButton>
  )
}

const StyledLink = styled(Link)<{
  $variant: ButtonVariant
  $size: ButtonSize
  $full?: boolean
}>`
  ${buttonStyles}
`

interface LinkButtonProps extends LinkProps {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
}

/** Link de navegação interna com a aparência de um botão. */
export function LinkButton({
  variant = 'primary',
  size = 'md',
  fullWidth,
  ...rest
}: LinkButtonProps) {
  return <StyledLink {...rest} $variant={variant} $size={size} $full={fullWidth} />
}

const StyledAnchor = styled.a<{
  $variant: ButtonVariant
  $size: ButtonSize
  $full?: boolean
}>`
  ${buttonStyles}
`

interface AnchorButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
}

/** Link externo ou de download com a aparência de um botão. */
export function AnchorButton({
  variant = 'primary',
  size = 'md',
  fullWidth,
  ...rest
}: AnchorButtonProps) {
  return <StyledAnchor {...rest} $variant={variant} $size={size} $full={fullWidth} />
}

export type { ButtonProps, ButtonVariant, ButtonSize }
