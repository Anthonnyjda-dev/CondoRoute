import { useMemo, useState } from 'react'
import { ArrowRight, Building2, DoorOpen, Home } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Button, LinkButton } from '../../components/Button'
import { EmptyState } from '../../components/EmptyState'
import { PageHeader } from '../../components/PageHeader'
import { Panel, Toolbar } from '../../components/Panel'
import { Pill } from '../../components/Pill'
import { QueryState } from '../../components/QueryState'
import { SearchInput } from '../../components/SearchInput'
import { CardGridSkeleton } from '../../components/Skeleton'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../../contexts/ToastContext'
import { keys, useCondos } from '../../hooks/queries'
import { errorMessage } from '../../hooks/useErrorMessage'
import { api } from '../../services/api'
import { plural } from '../../utils/format'
import { CondoFormModal } from './CondoFormModal'
import { CondoCard, Count, Grid } from './styles'

export function ManagePage() {
  const { user } = useAuth()
  const query = useCondos()
  const toast = useToast()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const [creating, setCreating] = useState(false)
  const [error, setError] = useState('')

  const create = useMutation({
    mutationFn: (name: string) => api.createCondo(name),
    onSuccess: async (condo) => {
      await queryClient.invalidateQueries({ queryKey: keys.condos })
      await queryClient.invalidateQueries({ queryKey: keys.dashboard })
      toast.success('Condomínio cadastrado.')
      setCreating(false)
      navigate(`/condominios/${condo.id}`)
    },
    onError: (e) => setError(errorMessage(e)),
  })

  const all = query.data?.condos ?? []
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return term ? all.filter((c) => c.name.toLowerCase().includes(term)) : all
  }, [all, search])

  const isSuper = user?.role === 'superadmin'

  return (
    <>
      <PageHeader
        title="Condomínios"
        subtitle="Selecione o condomínio para administrar suas portarias e residências."
        actions={
          isSuper && (
            <Button
              intent="create"
              size="lg"
              onClick={() => {
                setError('')
                setCreating(true)
              }}
            >
              Novo condomínio
            </Button>
          )
        }
      />
      <QueryState query={query} skeleton={<CardGridSkeleton />}>
        <Panel
          title="Condomínios cadastrados"
          subtitle="Cada condomínio isola suas residências, portarias e usuários."
          aside={<Pill>{plural(all.length, 'cadastrado', 'cadastrados')}</Pill>}
          flush
        >
          <Toolbar>
            <div className="grow">
              <SearchInput
                label="Buscar condomínio"
                placeholder="Buscar condomínio pelo nome"
                value={search}
                onChange={setSearch}
              />
            </div>
            {search && (
              <Count aria-live="polite">
                {plural(filtered.length, 'resultado', 'resultados')}
              </Count>
            )}
          </Toolbar>
          <div style={{ padding: 20 }}>
            {all.length === 0 ? (
              <EmptyState
                icon={Building2}
                title="Nenhum condomínio cadastrado."
                bare
                action={
                  isSuper && (
                    <Button intent="create" onClick={() => setCreating(true)}>
                      Novo condomínio
                    </Button>
                  )
                }
              >
                {isSuper
                  ? 'Cadastre o primeiro condomínio para começar a registrar residências e portarias.'
                  : 'Nenhum condomínio está vinculado à sua conta.'}
              </EmptyState>
            ) : filtered.length === 0 ? (
              <EmptyState kind="search" title="Nada encontrado" bare action={<Button intent="cancel" onClick={() => setSearch('')}>Limpar busca</Button>}>
                Nenhum condomínio corresponde a “{search}”.
              </EmptyState>
            ) : (
              <Grid>
                {filtered.map((c) => (
                  <CondoCard key={c.id}>
                    <div className="head">
                      <span className="tile">
                        <Building2 aria-hidden="true" />
                      </span>
                      <h3>{c.name}</h3>
                    </div>
                    <div className="stats">
                      <Pill icon={<Home aria-hidden="true" />}>{plural(c.houses, 'residência', 'residências')}</Pill>
                      <Pill icon={<DoorOpen aria-hidden="true" />}>{plural(c.gates, 'portaria', 'portarias')}</Pill>
                    </div>
                    <LinkButton
                      to={`/condominios/${c.id}`}
                      intent="neutral"
                      fullWidth
                      icon={<ArrowRight aria-hidden="true" />}
                      aria-label={`Gerenciar ${c.name}`}
                    >
                      Gerenciar
                    </LinkButton>
                  </CondoCard>
                ))}
              </Grid>
            )}
          </div>
        </Panel>
      </QueryState>
      {creating && (
        <CondoFormModal
          loading={create.isPending}
          error={error}
          onSubmit={(name) => {
            setError('')
            create.mutate(name)
          }}
          onClose={() => setCreating(false)}
        />
      )}
    </>
  )
}
