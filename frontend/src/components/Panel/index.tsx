import { PanelBody, PanelFooter, PanelHead, PanelRoot } from './styles'
import type { PanelProps } from './types'

export function Panel({
  title,
  subtitle,
  aside,
  flush,
  footer,
  headingLevel = 2,
  className,
  children,
}: PanelProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <PanelRoot className={className}>
      {(title || aside) && (
        <PanelHead>
          <div className="titles">
            {title && <Heading>{title}</Heading>}
            {subtitle && <p>{subtitle}</p>}
          </div>
          {aside && <div className="aside">{aside}</div>}
        </PanelHead>
      )}
      <PanelBody $flush={flush}>{children}</PanelBody>
      {footer && <PanelFooter>{footer}</PanelFooter>}
    </PanelRoot>
  )
}

export { Actions, Columns, FormRow, Inset, Spaced, Stack, Toolbar } from './styles'
