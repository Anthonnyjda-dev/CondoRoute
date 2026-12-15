import { useEffect } from 'react'
import { ShieldCheck } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { ThemeToggle } from '../ThemeToggle'
import { Aside, Eyebrow, Heading, Root, SecurePill } from './styles'
import type { PageHeaderProps } from './types'

/** Cabeçalho de página; também atualiza o título da aba do navegador. */
export function PageHeader({ title, subtitle }: PageHeaderProps) {
  const { user } = useAuth()

  useEffect(() => {
    document.title = `${title} · CondoRoute`
  }, [title])

  return (
    <Root>
      <Heading>
        <Eyebrow>
          CONDO ROUTE / {user?.role === 'porter' ? 'PAINEL DA PORTARIA' : 'PAINEL ADMINISTRATIVO'}
        </Eyebrow>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </Heading>
      <Aside>
        <SecurePill>
          <ShieldCheck size={14} aria-hidden="true" />
          Sessão segura
        </SecurePill>
        <ThemeToggle />
      </Aside>
    </Root>
  )
}
