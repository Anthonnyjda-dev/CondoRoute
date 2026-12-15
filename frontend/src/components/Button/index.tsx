import type { AnchorHTMLAttributes, ReactNode } from 'react'
import {
  ArrowLeft,
  Ban,
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Pencil,
  Plus,
  QrCode,
  RotateCcw,
  Save,
  Trash2,
  X,
  type LucideIcon,
} from 'lucide-react'
import { Link, type LinkProps } from 'react-router-dom'
import styled from 'styled-components'
import { Spinner } from '../Spinner'
import { Tooltip } from '../Tooltip'
import { buttonStyles, StyledButton, type Tone } from './styles'
import type { ButtonOptions, ButtonProps, ButtonSize, Intent } from './types'

interface Spec {
  tone: Tone
  Icon?: LucideIcon
}

/** Cor e ícone de cada intenção — fonte única de padronização dos botões. */
const specs: Record<Intent, Spec> = {
  create: { tone: 'primary', Icon: Plus },
  generate: { tone: 'primary', Icon: QrCode },
  primary: { tone: 'primary' },
  save: { tone: 'save', Icon: Save },
  approve: { tone: 'save', Icon: Check },
  edit: { tone: 'accent', Icon: Pencil },
  reactivate: { tone: 'accent', Icon: RotateCcw },
  delete: { tone: 'danger', Icon: Trash2 },
  reject: { tone: 'danger', Icon: X },
  revoke: { tone: 'danger', Icon: Ban },
  cancel: { tone: 'neutral', Icon: X },
  view: { tone: 'neutral', Icon: Eye },
  back: { tone: 'neutral', Icon: ArrowLeft },
  download: { tone: 'neutral', Icon: Download },
  external: { tone: 'neutral', Icon: ExternalLink },
  copy: { tone: 'neutral', Icon: Copy },
  neutral: { tone: 'neutral' },
  ghost: { tone: 'ghost' },
}

function resolve({ intent = 'primary', solid }: Pick<ButtonOptions, 'intent' | 'solid'>) {
  const spec = specs[intent]
  const tone: Tone = solid && spec.tone === 'danger' ? 'dangerSolid' : spec.tone
  return { tone, Icon: spec.Icon }
}

interface ContentProps extends ButtonOptions {
  loading?: boolean
  children: ReactNode
}

function Content({ intent, icon, loading, iconOnly, children, size = 'md' }: ContentProps) {
  const { Icon } = resolve({ intent })
  const iconSize = size === 'lg' ? 18 : 16
  let glyph: ReactNode = null
  if (loading) glyph = <Spinner size={iconSize - 2} label="" />
  else if (icon === false) glyph = null
  else if (icon) glyph = icon
  else if (Icon) glyph = <Icon aria-hidden="true" strokeWidth={2.1} />
  return (
    <>
      {glyph && <span className="icon">{glyph}</span>}
      {!iconOnly && <span className="label">{children}</span>}
    </>
  )
}

export function Button({
  intent = 'primary',
  size = 'md',
  fullWidth,
  icon,
  iconOnly,
  collapseLabel,
  solid,
  loading,
  disabled,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  const { tone } = resolve({ intent, solid })
  const button = (
    <StyledButton
      {...rest}
      type={type}
      $tone={tone}
      $size={size}
      $full={fullWidth}
      $iconOnly={iconOnly}
      $collapse={collapseLabel}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      aria-label={iconOnly ? String(children) : rest['aria-label']}
    >
      <Content intent={intent} icon={icon} loading={loading} iconOnly={iconOnly} size={size}>
        {children}
      </Content>
    </StyledButton>
  )
  return iconOnly && !disabled ? <Tooltip label={String(children)}>{button}</Tooltip> : button
}

const StyledLink = styled(Link)<{ $tone: Tone; $size: ButtonSize; $full?: boolean; $iconOnly?: boolean; $collapse?: boolean }>`
  ${buttonStyles}
`
const StyledAnchor = styled.a<{ $tone: Tone; $size: ButtonSize; $full?: boolean; $iconOnly?: boolean; $collapse?: boolean }>`
  ${buttonStyles}
`

interface LinkButtonProps extends ButtonOptions, Omit<LinkProps, 'children'> {
  children: ReactNode
}

/** Link de navegação interna com a aparência (e as intenções) de um botão. */
export function LinkButton({
  intent = 'primary',
  size = 'md',
  fullWidth,
  icon,
  iconOnly,
  collapseLabel,
  solid,
  children,
  ...rest
}: LinkButtonProps) {
  const { tone } = resolve({ intent, solid })
  return (
    <StyledLink
      {...rest}
      $tone={tone}
      $size={size}
      $full={fullWidth}
      $iconOnly={iconOnly}
      $collapse={collapseLabel}
      aria-label={iconOnly ? String(children) : rest['aria-label']}
    >
      <Content intent={intent} icon={icon} iconOnly={iconOnly} size={size}>
        {children}
      </Content>
    </StyledLink>
  )
}

interface AnchorButtonProps extends ButtonOptions, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  children: ReactNode
}

/** Link externo ou de download com a aparência de um botão. */
export function AnchorButton({
  intent = 'neutral',
  size = 'md',
  fullWidth,
  icon,
  iconOnly,
  collapseLabel,
  solid,
  children,
  ...rest
}: AnchorButtonProps) {
  const { tone } = resolve({ intent, solid })
  return (
    <StyledAnchor
      {...rest}
      $tone={tone}
      $size={size}
      $full={fullWidth}
      $iconOnly={iconOnly}
      $collapse={collapseLabel}
    >
      <Content intent={intent} icon={icon} iconOnly={iconOnly} size={size}>
        {children}
      </Content>
    </StyledAnchor>
  )
}

export type { ButtonProps, ButtonSize, Intent }
