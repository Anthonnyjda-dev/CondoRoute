import { useEffect, useState, type FormEvent } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { LinkButton, Button } from '../../components/Button'
import { Input } from '../../components/Input'
import { Notice } from '../../components/Notice'
import { FormRow, Panel, Spaced, Stack } from '../../components/Panel'
import { PageHeader } from '../../components/PageHeader'
import { Pill } from '../../components/Pill'
import { QueryState } from '../../components/QueryState'
import { Select } from '../../components/Select'
import { Column, Table } from '../../components/Table'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../../contexts/ToastContext'
import { keys, useUsers } from '../../hooks/queries'
import { errorMessage } from '../../hooks/useErrorMessage'
import { api } from '../../services/api'
import type { ManagedUser } from '../../types/api'
import { roleLabel } from '../../utils/format'
import { RowActions } from './styles'

export function UsersPage() {
  const { user } = useAuth()
  const query = useUsers()
  const toast = useToast()
  const queryClient = useQueryClient()
  const data = query.data

  const [condoId, setCondoId] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'admin' | 'porter'>(user?.role === 'superadmin' ? 'admin' : 'porter')
  const [error, setError] = useState('')

  const firstCondo = data?.condos[0]?.id
  useEffect(() => {
    if (!condoId && firstCondo !== undefined) setCondoId(String(firstCondo))
  }, [condoId, firstCondo])

  const create = useMutation({
    mutationFn: () =>
      api.createUser({ condo_id: Number(condoId), name, email, password, role }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: keys.users })
      setName('')
      setEmail('')
      setPassword('')
      toast.success('Usuário criado.')
    },
    onError: (e) => setError(errorMessage(e)),
  })

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    setError('')
    create.mutate()
  }

  return (
    <>
      <PageHeader
        title="Usuários e permissões"
        subtitle="Controle os acessos à administração de cada condomínio."
      />
      <QueryState query={query}>
        {data && (
          <>
            <Panel title="Criar usuário">
              <form onSubmit={onSubmit}>
                <Stack $gap={4}>
                  {error && <Notice tone="danger">{error}</Notice>}
                  <FormRow>
                    <Select
                      label="Condomínio"
                      required
                      value={condoId}
                      onChange={(e) => setCondoId(e.target.value)}
                      options={data.condos.map((c) => ({ value: c.id, label: c.name }))}
                    />
                    <Input
                      label="Nome"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <Input
                      label="E-mail"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </FormRow>
                  <FormRow>
                    <Input
                      label="Senha inicial (mínimo 12 caracteres)"
                      type="password"
                      required
                      minLength={12}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <Select
                      label="Perfil"
                      value={role}
                      onChange={(e) => setRole(e.target.value as 'admin' | 'porter')}
                      options={[
                        ...(user?.role === 'superadmin'
                          ? [{ value: 'admin', label: 'Administrador' }]
                          : []),
                        { value: 'porter', label: 'Porteiro' },
                      ]}
                    />
                  </FormRow>
                  <div>
                    <Button type="submit" loading={create.isPending} disabled={data.condos.length === 0}>
                      Criar usuário
                    </Button>
                  </div>
                </Stack>
              </form>
            </Panel>

            <Spaced>
              <Panel title="Usuários cadastrados" flush>
                <Table<ManagedUser>
                  rows={data.users}
                  label="Usuários cadastrados"
                  emptyText="Nenhum usuário cadastrado."
                >
                  <Column field="name" header="Nome" />
                  <Column field="email" header="E-mail" />
                  <Column header="Perfil" body={(m: ManagedUser) => roleLabel(m.role)} />
                  <Column
                    header="Condomínio"
                    body={(m: ManagedUser) => m.condo_name ?? 'Global'}
                  />
                  <Column
                    header="Ações"
                    body={(m: ManagedUser) => (
                      <RowActions>
                        {m.can_edit && (
                          <LinkButton
                            size="sm"
                            variant="secondary"
                            to={`/users/${m.id}/edit`}
                            aria-label={`Editar acesso de ${m.name}`}
                          >
                            Editar acesso
                          </LinkButton>
                        )}
                        {m.can_delete ? (
                          <LinkButton
                            size="sm"
                            variant="danger"
                            to={`/users/${m.id}/delete`}
                            aria-label={`Excluir usuário ${m.name}`}
                          >
                            Excluir
                          </LinkButton>
                        ) : m.is_self ? (
                          <Pill>Sua conta</Pill>
                        ) : (
                          !m.can_edit && '—'
                        )}
                      </RowActions>
                    )}
                  />
                </Table>
              </Panel>
            </Spaced>
          </>
        )}
      </QueryState>
    </>
  )
}
