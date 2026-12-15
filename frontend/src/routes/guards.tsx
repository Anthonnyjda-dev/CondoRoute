import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import styled from 'styled-components'
import { LinkButton } from '../components/Button'
import { Spinner } from '../components/Spinner'
import { useAuth } from '../contexts/AuthContext'
import type { Role } from '../types/api'

const Center = styled.div`
  min-height: 60vh;
  display: grid;
  place-items: center;
  gap: ${({ theme }) => theme.space(3)};
  text-align: center;
  color: ${({ theme }) => theme.colors.muted};

  h1 {
    color: ${({ theme }) => theme.colors.ink};
    font-size: 22px;
  }
`

const Message = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space(3)};
  justify-items: center;
`

export function FullPageLoader() {
  return (
    <Center>
      <Spinner size={28} label="Carregando" />
    </Center>
  )
}

export function Forbidden() {
  return (
    <Center>
      <Message>
        <h1>Sem permissão</h1>
        <p>Seu perfil não tem acesso a esta área.</p>
        <LinkButton to="/" variant="secondary">
          Voltar ao início
        </LinkButton>
      </Message>
    </Center>
  )
}

export function NotFound() {
  return (
    <Center>
      <Message>
        <h1>Página não encontrada</h1>
        <p>O endereço acessado não existe.</p>
        <LinkButton to="/" variant="secondary">
          Voltar ao início
        </LinkButton>
      </Message>
    </Center>
  )
}

interface RequireAuthProps {
  /** Perfis autorizados; omitido = qualquer usuário autenticado. */
  roles?: Role[]
  /** Porteiro sem acesso é enviado à portaria em vez de ver o aviso. */
  porterRedirect?: boolean
  children: ReactNode
}

/**
 * Atalho de navegação: a autorização real continua no backend, que responde
 * 401/403 a qualquer chamada indevida.
 */
export function RequireAuth({ roles, porterRedirect, children }: RequireAuthProps) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <FullPageLoader />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (roles && !roles.includes(user.role)) {
    if (porterRedirect && user.role === 'porter') return <Navigate to="/portaria" replace />
    return <Forbidden />
  }
  return <>{children}</>
}

/** `/`: dashboard para quem tem sessão, login para os demais. */
export function HomeRedirect() {
  const { user, loading } = useAuth()
  if (loading) return <FullPageLoader />
  if (!user) return <Navigate to="/login" replace />
  return <Navigate to={user.role === 'porter' ? '/portaria' : '/dashboard'} replace />
}
