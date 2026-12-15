import { Fragment, useEffect } from 'react'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Actions, Crumbs, Heading, Root } from './styles'
import type { PageHeaderProps } from './types'

/** Cabeçalho de página: trilha, título, subtítulo e ação principal. */
export function PageHeader({ title, subtitle, actions, breadcrumb }: PageHeaderProps) {
  useEffect(() => {
    document.title = `${title} · CondoRoute`
  }, [title])

  return (
    <Root>
      <Heading>
        {breadcrumb && breadcrumb.length > 0 && (
          <Crumbs aria-label="Trilha de navegação">
            <ol>
              {breadcrumb.map((crumb, i) => (
                <Fragment key={crumb.label}>
                  <li>
                    {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
                    {i < breadcrumb.length - 1 && <ChevronRight size={14} aria-hidden="true" />}
                  </li>
                </Fragment>
              ))}
            </ol>
          </Crumbs>
        )}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </Heading>
      {actions && <Actions>{actions}</Actions>}
    </Root>
  )
}
