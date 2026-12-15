import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Button } from '../../components/Button'
import { Input } from '../../components/Input'
import { Notice } from '../../components/Notice'
import { InlineForm, Panel, Stack } from '../../components/Panel'
import { PageHeader } from '../../components/PageHeader'
import { Pill } from '../../components/Pill'
import { QueryState } from '../../components/QueryState'
import { Column, Table } from '../../components/Table'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../../contexts/ToastContext'
import { errorMessage } from '../../hooks/useErrorMessage'
import { keys, useCondos } from '../../hooks/queries'
import { api } from '../../services/api'
import type { CondoRow } from '../../types/api'
import { plural } from '../../utils/format'

export function ManagePage() {
  const { user } = useAuth()
  const query = useCondos()
  const toast = useToast()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const create = useMutation({
    mutationFn: () => api.createCondo(name),
    onSuccess: async (condo) => {
      await queryClient.invalidateQueries({ queryKey: keys.condos })
      await queryClient.invalidateQueries({ queryKey: keys.dashboard })
      toast.success('Condomínio cadastrado.')
      navigate(`/condominios/${condo.id}`)
    },
    onError: (e) => setError(errorMessage(e)),
  })

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    setError('')
    create.mutate()
  }

  const condos = query.data?.condos ?? []

  return (
    <>
      <PageHeader
        title="Condomínios"
        subtitle="Selecione o condomínio para administrar suas portarias e residências."
      />
      <QueryState query={query}>
        <Panel
          title="Condomínios cadastrados"
          flush
          aside={<Pill>{plural(condos.length, 'cadastrado', 'cadastrados')}</Pill>}
        >
          {user?.role === 'superadmin' && (
            <InlineForm onSubmit={onSubmit}>
              <Stack $gap={3}>
                {error && <Notice tone="danger">{error}</Notice>}
                <div className="row">
                  <div className="grow">
                    <Input
                      label="Nome do novo condomínio"
                      required
                      minLength={3}
                      maxLength={150}
                      placeholder="Nome oficial do condomínio"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <Button type="submit" loading={create.isPending}>
                    Cadastrar condomínio
                  </Button>
                </div>
              </Stack>
            </InlineForm>
          )}
          <Table<CondoRow>
            rows={condos}
            label="Condomínios"
            emptyText="Nenhum condomínio cadastrado."
          >
            <Column field="name" header="Condomínio" body={(c: CondoRow) => <b>{c.name}</b>} />
            <Column field="houses" header="Residências" />
            <Column field="gates" header="Portarias" />
            <Column
              header="Gestão"
              body={(c: CondoRow) => (
                <Link to={`/condominios/${c.id}`} aria-label={`Gerenciar ${c.name}`}>
                  Gerenciar →
                </Link>
              )}
            />
          </Table>
        </Panel>
      </QueryState>
    </>
  )
}
