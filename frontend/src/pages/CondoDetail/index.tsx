import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { DoorOpen, Home, MapPinned } from 'lucide-react'
import { Button, LinkButton } from '../../components/Button'
import { EmptyState } from '../../components/EmptyState'
import { Metric, MetricGrid } from '../../components/Metric'
import { PageHeader } from '../../components/PageHeader'
import { Panel, Toolbar } from '../../components/Panel'
import { Pill } from '../../components/Pill'
import { QueryState } from '../../components/QueryState'
import { SearchInput } from '../../components/SearchInput'
import { MetricsSkeleton, SkeletonGroup, TableSkeleton } from '../../components/Skeleton'
import { Column, Table } from '../../components/Table'
import { Tabs } from '../../components/Tabs'
import { useCondoDetail } from '../../hooks/queries'
import type { House } from '../../types/api'
import { plural } from '../../utils/format'
import { GateCreateModal } from './GateCreateModal'
import { HouseCreateModal } from './HouseCreateModal'
import { HouseEditModal } from './HouseEditModal'
import { GateGrid, Mono, TabBody } from './styles'

type TabId = 'houses' | 'gates'
type Dialog = 'house' | 'gate' | null

export function CondoDetailPage() {
  const condoId = Number(useParams().id)
  const query = useCondoDetail(condoId)
  const [tab, setTab] = useState<TabId>('houses')
  const [search, setSearch] = useState('')
  const [dialog, setDialog] = useState<Dialog>(null)
  const [editing, setEditing] = useState<House | null>(null)

  const data = query.data
  const houses = useMemo(() => {
    const term = search.trim().toLowerCase()
    const all = data?.houses ?? []
    if (!term) return all
    return all.filter((h) =>
      [h.block, h.number, h.reference, `${h.block}${h.number}`].some((v) => v.toLowerCase().includes(term)),
    )
  }, [data, search])

  const verified = data?.houses.filter((h) => h.route_verified).length ?? 0

  return (
    <>
      <PageHeader
        title={data?.condo.name ?? 'Condomínio'}
        subtitle="Gerencie as residências e portarias vinculadas a este condomínio."
        breadcrumb={[
          { label: 'Condomínios', to: '/manage' },
          { label: data?.condo.name ?? '…' },
        ]}
        actions={
          <LinkButton to="/manage" intent="back">
            Voltar aos condomínios
          </LinkButton>
        }
      />
      <QueryState
        query={query}
        skeleton={
          <SkeletonGroup>
            <MetricsSkeleton count={3} />
            <TableSkeleton rows={4} cols={5} />
          </SkeletonGroup>
        }
      >
        {data && (
          <>
            <MetricGrid>
              <Metric label="Residências" value={data.houses.length} note="Destinos cadastrados" icon={Home} tone="green" />
              <Metric label="Portarias" value={data.gates.length} note="Origens do entregador" icon={DoorOpen} tone="info" />
              <Metric label="Rotas verificadas" value={verified} note={`de ${plural(data.houses.length, 'residência', 'residências')}`} icon={MapPinned} tone="teal" />
            </MetricGrid>

            <Tabs
              label="Dados do condomínio"
              value={tab}
              onChange={(id) => setTab(id as TabId)}
              items={[
                { id: 'houses', label: 'Residências', count: data.houses.length, icon: Home },
                { id: 'gates', label: 'Portarias', count: data.gates.length, icon: DoorOpen },
              ]}
            />

            <TabBody role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
              {tab === 'houses' ? (
                <Panel
                  title={`Residências de ${data.condo.name}`}
                  aside={<Pill>{plural(data.houses.length, 'item', 'itens')}</Pill>}
                  flush
                >
                  <Toolbar>
                    <div className="grow">
                      <SearchInput
                        label="Buscar residência"
                        placeholder="Buscar por quadra, casa ou referência"
                        value={search}
                        onChange={setSearch}
                      />
                    </div>
                    <Button intent="create" onClick={() => setDialog('house')}>
                      Nova residência
                    </Button>
                  </Toolbar>
                  <Table<House>
                    rows={houses}
                    label="Residências"
                    emptyText={search ? 'Nenhuma residência encontrada.' : 'Nenhuma residência cadastrada.'}
                    emptyHint={
                      search
                        ? `Nada corresponde a “${search}”.`
                        : 'Cadastre a primeira residência para poder gerar QR Codes.'
                    }
                  >
                    <Column field="block" header="Quadra" body={(h: House) => <span className="cell-main">{h.block}</span>} />
                    <Column field="number" header="Casa" body={(h: House) => <span className="cell-main">{h.number}</span>} />
                    <Column
                      className="hide-sm"
                      headerClassName="hide-sm"
                      header="Coordenadas"
                      body={(h: House) => (
                        <Mono>
                          {h.lat}, {h.lng}
                        </Mono>
                      )}
                    />
                    <Column className="hide-sm" headerClassName="hide-sm" field="reference" header="Referência" body={(h: House) => h.reference || '—'} />
                    <Column
                      header="Rota"
                      body={(h: House) => (
                        <Pill tone={h.route_verified ? 'success' : 'neutral'} dot>
                          {h.route_verified ? 'Verificada' : 'Não verificada'}
                        </Pill>
                      )}
                    />
                    <Column
                      header="Ação"
                      body={(h: House) => (
                        <div className="cell-actions">
                          <Button
                            intent="edit"
                            size="sm"
                            collapseLabel
                            onClick={() => setEditing(h)}
                            aria-label={`Editar Quadra ${h.block} Casa ${h.number}`}
                          >
                            Editar
                          </Button>
                        </div>
                      )}
                    />
                  </Table>
                </Panel>
              ) : (
                <Panel
                  title="Portarias"
                  subtitle="Pontos de origem que o entregador pode usar."
                  aside={
                    <Button intent="create" onClick={() => setDialog('gate')}>
                      Nova portaria
                    </Button>
                  }
                  flush
                >
                  {data.gates.length === 0 ? (
                    <div style={{ padding: 20 }}>
                      <EmptyState
                        icon={DoorOpen}
                        title="Nenhuma portaria cadastrada."
                        bare
                        action={
                          <Button intent="create" onClick={() => setDialog('gate')}>
                            Nova portaria
                          </Button>
                        }
                      >
                        Sem portaria, o mapa usa a localização atual do entregador como origem.
                      </EmptyState>
                    </div>
                  ) : (
                    <GateGrid aria-label="Portarias cadastradas">
                      {data.gates.map((g) => (
                        <li key={g.id}>
                          <span className="tile">
                            <DoorOpen aria-hidden="true" />
                          </span>
                          <div>
                            <b>{g.name}</b>
                            <small>
                              {g.lat !== null ? g.lat : 'Sem coordenadas'}, {g.lng !== null ? g.lng : '—'}
                            </small>
                          </div>
                        </li>
                      ))}
                    </GateGrid>
                  )}
                </Panel>
              )}
            </TabBody>
          </>
        )}
      </QueryState>

      {dialog === 'house' && <HouseCreateModal condoId={condoId} onClose={() => setDialog(null)} />}
      {dialog === 'gate' && <GateCreateModal condoId={condoId} onClose={() => setDialog(null)} />}
      {editing && (
        <HouseEditModal key={editing.id} house={editing} condoId={condoId} onClose={() => setEditing(null)} />
      )}
    </>
  )
}
