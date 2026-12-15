import { PanelDescription, PanelHead, PanelRoot } from './styles'
import type { PanelProps } from './types'

export function Panel({
  title,
  description,
  aside,
  flush,
  headingLevel = 2,
  className,
  children,
}: PanelProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <PanelRoot $flush={flush} className={className}>
      {title && (
        <PanelHead style={flush ? { padding: '20px 24px 0' } : undefined}>
          <Heading>{title}</Heading>
          {aside}
        </PanelHead>
      )}
      {description && (
        <PanelDescription style={flush ? { padding: '0 24px' } : undefined}>
          {description}
        </PanelDescription>
      )}
      {children}
    </PanelRoot>
  )
}

export { Actions, Columns, FormRow, InlineForm, Inset, Spaced, Stack } from './styles'
