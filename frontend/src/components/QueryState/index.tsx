import type { ReactNode } from 'react'
import styled from 'styled-components'
import { errorMessage } from '../../hooks/useErrorMessage'
import { Button } from '../Button'
import { Notice } from '../Notice'
import { Spinner } from '../Spinner'

const Center = styled.div<{ $column?: boolean }>`
  display: flex;
  flex-direction: ${({ $column }) => ($column ? 'column' : 'row')};
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space(3)};
  padding: ${({ theme }) => theme.space(12)} 0;
  color: ${({ theme }) => theme.colors.muted};
`

interface QueryLike {
  isPending: boolean
  isError: boolean
  error: unknown
  refetch: () => unknown
}

interface QueryStateProps {
  query: QueryLike
  children: ReactNode
}

/** Carregando / erro com nova tentativa / conteúdo. */
export function QueryState({ query, children }: QueryStateProps) {
  if (query.isPending) {
    return (
      <Center>
        <Spinner label="Carregando" /> Carregando…
      </Center>
    )
  }
  if (query.isError) {
    return (
      <Center $column>
        <Notice tone="danger">{errorMessage(query.error)}</Notice>
        <Button variant="secondary" onClick={() => query.refetch()}>
          Tentar novamente
        </Button>
      </Center>
    )
  }
  return <>{children}</>
}
