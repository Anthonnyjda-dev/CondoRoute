import type { ReactNode } from 'react'
import { RefreshCw } from 'lucide-react'
import { errorMessage } from '../../hooks/useErrorMessage'
import { Button } from '../Button'
import { EmptyState } from '../EmptyState'
import { Spinner } from '../Spinner'

interface QueryLike {
  isPending: boolean
  isError: boolean
  error: unknown
  refetch: () => unknown
}

interface QueryStateProps {
  query: QueryLike
  /** Esqueleto exibido durante o carregamento (padrão: spinner). */
  skeleton?: ReactNode
  children: ReactNode
}

/** Carregando (skeleton) / erro com nova tentativa / conteúdo. */
export function QueryState({ query, skeleton, children }: QueryStateProps) {
  if (query.isPending) {
    return (
      <>
        {skeleton ?? (
          <div style={{ display: 'grid', placeItems: 'center', padding: 48 }}>
            <Spinner label="Carregando" size={26} />
          </div>
        )}
      </>
    )
  }
  if (query.isError) {
    return (
      <EmptyState
        kind="error"
        title="Não foi possível carregar"
        action={
          <Button intent="neutral" icon={<RefreshCw aria-hidden="true" />} onClick={() => query.refetch()}>
            Tentar novamente
          </Button>
        }
      >
        {errorMessage(query.error)}
      </EmptyState>
    )
  }
  return <>{children}</>
}
