import { useMemo, useState } from 'react'
import { Button, LinkButton } from '../../components/Button'
import { Avatar } from '../../components/Avatar'
import { PageHeader } from '../../components/PageHeader'
import { Panel, Toolbar } from '../../components/Panel'
import { Pill } from '../../components/Pill'
import type { PillTone } from '../../components/Pill/types'
import { QueryState } from '../../components/QueryState'
import { SearchInput } from '../../components/SearchInput'
import { Skeleton, SkeletonGroup, TableSkeleton } from '../../components/Skeleton'
import { Column, Table } from '../../components/Table'
import { useUsers } from '../../hooks/queries'
import type { ManagedUser } from '../../types/api'
import { plural, roleLabel } from '../../utils/format'
import { UserCreateModal } from './UserCreateModal'
import { Identity, RowActions } from './styles'

const roleTone: Record<string, PillTone> = { superadmin: 'info', admin: 'success', porter: 'neutral' }

export function UsersPage() {
  const query = useUsers()
  const data = query.data
  const [search, setSearch] = useState('')
  const [creating, setCreating] = useState(false)

  const users = useMemo(() => {
    const all = data?.users ?? []
    const term = search.trim().toLowerCase()
    return term
      ? all.filter((u) => [u.name, u.email, u.condo_name ?? ''].some((v) => v.toLowerCase().includes(term)))
      : all
  }, [data, search])

  return (
    <>
      <PageHeader
        title="Usuários e permissões"
        subtitle="Controle os acessos à administração de cada condomínio."
        actions={
          <Button intent="create" size="lg" onClick={() => setCreating(true)} disabled={!data || data.condos.length === 0}>
            Novo usuário
          </Button>
        }
      />
      <QueryState
        query={query}
        skeleton={
          <SkeletonGroup>
            <Skeleton height={44} radius={10} />
            <TableSkeleton rows={5} cols={4} />
          </SkeletonGroup>
        }
      >
        {data && (
          <Panel
            title="Usuários cadastrados"
            subtitle="Quem pode entrar no sistema e com qual perfil."
            aside={<Pill>{plural(data.users.length, 'usuário', 'usuários')}</Pill>}
            flush
          >
            <Toolbar>
              <div className="grow">
                <SearchInput
                  label="Buscar usuário"
                  placeholder="Buscar por nome, e-mail ou condomínio"
                  value={search}
                  onChange={setSearch}
                />
              </div>
            </Toolbar>
            <Table<ManagedUser>
              rows={users}
              label="Usuários cadastrados"
              emptyText={search ? 'Nenhum usuário encontrado.' : 'Nenhum usuário cadastrado.'}
              emptyHint={search ? `Nada corresponde a “${search}”.` : undefined}
            >
              <Column
                header="Usuário"
                body={(m: ManagedUser) => (
                  <Identity>
                    <Avatar name={m.name} />
                    <div>
                      <div className="cell-main">{m.name}</div>
                      <div className="cell-sub">{m.email}</div>
                    </div>
                  </Identity>
                )}
              />
              <Column
                header="Perfil"
                body={(m: ManagedUser) => (
                  <Pill tone={roleTone[m.role] ?? 'neutral'}>{roleLabel(m.role)}</Pill>
                )}
              />
              <Column className="hide-sm" headerClassName="hide-sm" header="Condomínio" body={(m: ManagedUser) => m.condo_name ?? 'Global'} />
              <Column
                header="Ações"
                body={(m: ManagedUser) => (
                  <RowActions>
                    {m.can_edit && (
                      <LinkButton
                        size="sm"
                        intent="edit"
                        collapseLabel
                        to={`/users/${m.id}/edit`}
                        aria-label={`Editar acesso de ${m.name}`}
                      >
                        Editar acesso
                      </LinkButton>
                    )}
                    {m.can_delete ? (
                      <LinkButton
                        size="sm"
                        intent="delete"
                        collapseLabel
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
        )}
      </QueryState>
      {creating && data && <UserCreateModal condos={data.condos} onClose={() => setCreating(false)} />}
    </>
  )
}
