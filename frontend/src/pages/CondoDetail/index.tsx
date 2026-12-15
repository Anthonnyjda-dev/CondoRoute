import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Pencil } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Button } from '../../components/Button'
import { Input } from '../../components/Input'
import { Metric, MetricGrid } from '../../components/Metric'
import { Notice } from '../../components/Notice'
import { Columns, FormRow, Panel, Spaced, Stack } from '../../components/Panel'
import { PageHeader } from '../../components/PageHeader'
import { Pill } from '../../components/Pill'
import { QueryState } from '../../components/QueryState'
import { Column, Table } from '../../components/Table'
import { useToast } from '../../contexts/ToastContext'
import { keys, useCondoDetail } from '../../hooks/queries'
import { errorMessage } from '../../hooks/useErrorMessage'
import { api } from '../../services/api'
import { plural } from '../../utils/format'
import type { GatePayload, House, HousePayload } from '../../types/api'
import { emptyHouse, HouseFields } from './HouseFields'
import { HouseEditModal } from './HouseEditModal'
import { BackLink, GateList, Mono } from './styles'

const emptyGate: GatePayload = { name: '', lat: '', lng: '' }

export function CondoDetailPage() {
  const condoId = Number(useParams().id)
  const query = useCondoDetail(condoId)
  const toast = useToast()
  const queryClient = useQueryClient()

  const [gate, setGate] = useState<GatePayload>(emptyGate)
  const [gateError, setGateError] = useState('')
  const [house, setHouse] = useState<HousePayload>(emptyHouse)
  const [houseError, setHouseError] = useState('')
  const [editing, setEditing] = useState<House | null>(null)

  const refresh = async () => {
    await queryClient.invalidateQueries({ queryKey: keys.condo(condoId) })
    await queryClient.invalidateQueries({ queryKey: keys.condos })
    await queryClient.invalidateQueries({ queryKey: keys.dashboard })
  }

  const addGate = useMutation({
    mutationFn: () => api.createGate(condoId, gate),
    onSuccess: async () => {
      await refresh()
      setGate(emptyGate)
      toast.success('Portaria cadastrada.')
    },
    onError: (e) => setGateError(errorMessage(e)),
  })

  const addHouse = useMutation({
    mutationFn: () => api.createHouse(condoId, house),
    onSuccess: async () => {
      await refresh()
      setHouse(emptyHouse)
      toast.success('Residência cadastrada.')
    },
    onError: (e) => setHouseError(errorMessage(e)),
  })

  const submitGate = (event: FormEvent) => {
    event.preventDefault()
    setGateError('')
    addGate.mutate()
  }
  const submitHouse = (event: FormEvent) => {
    event.preventDefault()
    setHouseError('')
    addHouse.mutate()
  }

  const data = query.data

  return (
    <>
      <PageHeader
        title={data?.condo.name ?? 'Condomínio'}
        subtitle="Gerencie as residências e portarias vinculadas a este condomínio."
      />
      <BackLink>
        <Link to="/manage">
          <ArrowLeft size={16} aria-hidden="true" />
          Voltar aos condomínios
        </Link>
      </BackLink>
      <QueryState query={query}>
        {data && (
          <>
            <MetricGrid>
              <Metric label="Residências" value={data.houses.length} />
              <Metric label="Portarias" value={data.gates.length} />
            </MetricGrid>

            <Columns>
              <Panel title="Cadastrar portaria">
                <form onSubmit={submitGate}>
                  <Stack $gap={4}>
                    {gateError && <Notice tone="danger">{gateError}</Notice>}
                    <Input
                      label="Identificação da portaria"
                      required
                      placeholder="Entrada principal"
                      value={gate.name}
                      onChange={(e) => setGate({ ...gate, name: e.target.value })}
                    />
                    <FormRow>
                      <Input
                        label="Latitude"
                        type="number"
                        step="any"
                        placeholder="-10.0000000"
                        value={gate.lat}
                        onChange={(e) => setGate({ ...gate, lat: e.target.value })}
                      />
                      <Input
                        label="Longitude"
                        type="number"
                        step="any"
                        placeholder="-37.0000000"
                        value={gate.lng}
                        onChange={(e) => setGate({ ...gate, lng: e.target.value })}
                      />
                    </FormRow>
                    <div>
                      <Button type="submit" loading={addGate.isPending}>
                        Cadastrar portaria
                      </Button>
                    </div>
                  </Stack>
                </form>
                <GateList aria-label="Portarias cadastradas">
                  {data.gates.length === 0 && <li className="none">Nenhuma portaria cadastrada.</li>}
                  {data.gates.map((g) => (
                    <li key={g.id}>
                      <b>{g.name}</b>
                      <small>
                        {g.lat !== null ? g.lat : 'Sem coordenadas'}, {g.lng !== null ? g.lng : '—'}
                      </small>
                    </li>
                  ))}
                </GateList>
              </Panel>

              <Panel title="Cadastrar residência">
                <form onSubmit={submitHouse}>
                  <Stack $gap={4}>
                    {houseError && <Notice tone="danger">{houseError}</Notice>}
                    <HouseFields value={house} onChange={setHouse} coordSuffix=" da entrada" />
                    <div>
                      <Button type="submit" loading={addHouse.isPending}>
                        Cadastrar residência
                      </Button>
                    </div>
                  </Stack>
                </form>
              </Panel>
            </Columns>

            <Spaced>
              <Panel
                title={`Residências de ${data.condo.name}`}
                flush
                aside={<Pill>{plural(data.houses.length, 'item', 'itens')}</Pill>}
              >
                <Table<House>
                  rows={data.houses}
                  label="Residências"
                  emptyText="Nenhuma residência cadastrada."
                >
                  <Column field="block" header="Quadra" />
                  <Column field="number" header="Casa" />
                  <Column
                    header="Coordenadas"
                    body={(h: House) => (
                      <Mono>
                        {h.lat}, {h.lng}
                      </Mono>
                    )}
                  />
                  <Column field="reference" header="Referência" body={(h: House) => h.reference || '—'} />
                  <Column
                    header="Ação"
                    body={(h: House) => (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setEditing(h)}
                        aria-label={`Editar Quadra ${h.block} Casa ${h.number}`}
                      >
                        <Pencil size={14} aria-hidden="true" />
                        Editar
                      </Button>
                    )}
                  />
                </Table>
              </Panel>
            </Spaced>
          </>
        )}
      </QueryState>
      {editing && (
        <HouseEditModal key={editing.id} house={editing} condoId={condoId} onClose={() => setEditing(null)} />
      )}
    </>
  )
}
