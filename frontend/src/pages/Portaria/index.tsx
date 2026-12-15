import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Download, ExternalLink } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { AnchorButton, Button } from '../../components/Button'
import { ConfirmDialog } from '../../components/ConfirmDialog'
import { EmptyState } from '../../components/EmptyState'
import { Notice } from '../../components/Notice'
import { Columns, Panel, Spaced, Stack } from '../../components/Panel'
import { PageHeader } from '../../components/PageHeader'
import { Pagination } from '../../components/Pagination'
import { Pill } from '../../components/Pill'
import { QueryState } from '../../components/QueryState'
import { Select } from '../../components/Select'
import { Column, Table } from '../../components/Table'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../../contexts/ToastContext'
import { keys, usePortaria } from '../../hooks/queries'
import { errorMessage } from '../../hooks/useErrorMessage'
import { api } from '../../services/api'
import type { PortariaLink } from '../../types/api'
import { formatDateTime, plural } from '../../utils/format'
import { PorterIntro, QrBox, RowActions } from './styles'

type LinkAction = 'revoke' | 'reactivate' | 'delete'

const confirmCopy: Record<LinkAction, { title: string; text: string; button: string; danger: boolean }> = {
  revoke: {
    title: 'Revogar link',
    text: 'Revogar este link? O QR deixa de funcionar até ser reativado.',
    button: 'Revogar',
    danger: true,
  },
  reactivate: {
    title: 'Reativar link',
    text: 'Reativar este link?',
    button: 'Reativar',
    danger: false,
  },
  delete: {
    title: 'Excluir QR',
    text: 'Excluir permanentemente este QR? O registro de auditoria será preservado.',
    button: 'Excluir',
    danger: true,
  },
}

const doneMessage: Record<LinkAction, string> = {
  revoke: 'Link revogado.',
  reactivate: 'Link reativado.',
  delete: 'QR excluído.',
}

export function PortariaPage() {
  const { user } = useAuth()
  const toast = useToast()
  const queryClient = useQueryClient()
  const [params, setParams] = useSearchParams()
  const page = Math.max(1, Number(params.get('page')) || 1)
  const created = params.get('created') ?? ''
  const query = usePortaria(page)
  const data = query.data

  const [condoId, setCondoId] = useState('')
  const [houseId, setHouseId] = useState('')
  const [gateId, setGateId] = useState('')
  const [formError, setFormError] = useState('')
  const [pending, setPending] = useState<{ action: LinkAction; link: PortariaLink } | null>(null)

  // Condomínio inicial: o primeiro disponível (o do porteiro é sempre um só).
  const firstCondo = data?.condos[0]?.id
  useEffect(() => {
    if (!condoId && firstCondo !== undefined) setCondoId(String(firstCondo))
  }, [condoId, firstCondo])

  const houses = useMemo(
    () => (data?.houses ?? []).filter((h) => String(h.condo_id) === condoId),
    [data, condoId],
  )
  const gates = useMemo(
    () => (data?.gates ?? []).filter((g) => String(g.condo_id) === condoId),
    [data, condoId],
  )

  // Troca de condomínio: a residência e a portaria escolhidas deixam de valer.
  useEffect(() => {
    if (!houses.some((h) => String(h.id) === houseId)) {
      setHouseId(houses[0] ? String(houses[0].id) : '')
    }
    if (gateId && !gates.some((g) => String(g.id) === gateId)) setGateId('')
  }, [houses, gates, houseId, gateId])

  const setSearch = (next: { page?: number; created?: string | null }) => {
    const p = new URLSearchParams(params)
    if (next.page !== undefined) {
      if (next.page <= 1) p.delete('page')
      else p.set('page', String(next.page))
    }
    if (next.created !== undefined) {
      if (next.created) p.set('created', next.created)
      else p.delete('created')
    }
    setParams(p, { replace: true })
  }

  const refresh = () => queryClient.invalidateQueries({ queryKey: keys.portaria })

  const generate = useMutation({
    mutationFn: () => api.createLink(Number(houseId), gateId ? Number(gateId) : null),
    onSuccess: async (link) => {
      await refresh()
      await queryClient.invalidateQueries({ queryKey: keys.dashboard })
      toast.success('QR Code gerado.')
      setParams(new URLSearchParams({ created: link.token }), { replace: true })
    },
    onError: (e) => setFormError(errorMessage(e)),
  })

  const act = useMutation({
    mutationFn: ({ action, link }: { action: LinkAction; link: PortariaLink }) => {
      if (action === 'revoke') return api.revokeLink(link.id)
      if (action === 'reactivate') return api.reactivateLink(link.id)
      return api.deleteLink(link.id)
    },
    onSuccess: async (_r, { action }) => {
      await refresh()
      toast.success(doneMessage[action])
      setPending(null)
    },
    onError: (e) => {
      toast.error(errorMessage(e))
      setPending(null)
    },
  })

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    setFormError('')
    generate.mutate()
  }

  const isPorter = user?.role === 'porter'
  const condoName = data?.condos[0]?.name
  const copy = pending ? confirmCopy[pending.action] : null

  return (
    <>
      <PageHeader
        title="Portaria e QR Code"
        subtitle="Selecione condomínio, residência e portaria para gerar o acesso do entregador."
      />
      {isPorter && (
        <PorterIntro>
          <div className="eyebrow">PORTARIA · {condoName ?? 'CONDOMÍNIO'}</div>
          <h2>Olá, {user?.name}.</h2>
          <p>Escolha a residência, gere o QR Code e acompanhe os acessos do seu condomínio.</p>
        </PorterIntro>
      )}
      <QueryState query={query}>
        {data && (
          <>
            <Columns>
              <Panel
                title="Nova orientação de entrega"
                description="O QR abre o CondoRoute com opções de Google Maps, Waze, Apple Mapas e mapa interno."
              >
                <form onSubmit={onSubmit}>
                  <Stack $gap={4}>
                    {formError && <Notice tone="danger">{formError}</Notice>}
                    <Select
                      label="1. Condomínio"
                      required
                      value={condoId}
                      onChange={(e) => setCondoId(e.target.value)}
                      options={data.condos.map((c) => ({ value: c.id, label: c.name }))}
                    />
                    <Select
                      label="2. Residência de destino"
                      required
                      value={houseId}
                      onChange={(e) => setHouseId(e.target.value)}
                      options={houses.map((h) => ({
                        value: h.id,
                        label: `Quadra ${h.block} · Casa ${h.number}`,
                      }))}
                    />
                    <Select
                      label="3. Portaria de origem"
                      value={gateId}
                      onChange={(e) => setGateId(e.target.value)}
                      placeholder="Usar localização atual do entregador"
                      options={gates.map((g) => ({ value: g.id, label: g.name }))}
                    />
                    <Notice tone="warning">
                      O endereço correto não garante que o aplicativo externo reconheça as ruas
                      internas.
                    </Notice>
                    <Button type="submit" fullWidth disabled={!houseId} loading={generate.isPending}>
                      Gerar QR seguro
                    </Button>
                    {data.houses.length === 0 && (
                      <EmptyState title="Nenhuma residência disponível.">
                        {isPorter ? (
                          'Solicite o cadastro ao administrador do condomínio.'
                        ) : (
                          <>
                            Cadastre primeiro as residências em <Link to="/manage">Condomínios</Link>.
                          </>
                        )}
                      </EmptyState>
                    )}
                  </Stack>
                </form>
              </Panel>

              <Panel title="QR para o entregador">
                {created ? (
                  <QrBox>
                    <img src={`/qr/${encodeURIComponent(created)}.png`} alt="QR Code do endereço" />
                    <b>QR Code gerado</b>
                    <small>Abra a página pública em um endereço acessível ao celular.</small>
                    <RowActions $center>
                      <AnchorButton
                        href={`/qr/${encodeURIComponent(created)}.png`}
                        download="condoroute-qr.png"
                      >
                        <Download size={16} aria-hidden="true" />
                        Baixar QR
                      </AnchorButton>
                      <AnchorButton
                        variant="secondary"
                        href={`${data.public_url}/r/${created}`}
                        target="_blank"
                        rel="noopener"
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                        Abrir página do entregador
                      </AnchorButton>
                    </RowActions>
                  </QrBox>
                ) : (
                  <EmptyState title="Pronto para gerar">
                    Selecione o condomínio e o destino.
                  </EmptyState>
                )}
              </Panel>
            </Columns>

            <Spaced>
              <Panel
                title="Links gerados"
                flush
                aside={<Pill>{plural(data.total, 'registro', 'registros')} · 10 por página</Pill>}
              >
                <Table<PortariaLink>
                  rows={data.links}
                  label="Links gerados"
                  emptyText="Nenhum link gerado."
                >
                  <Column field="house_label" header="Residência" />
                  <Column header="Data" body={(l: PortariaLink) => formatDateTime(l.created_at)} />
                  <Column
                    header="Status"
                    body={(l: PortariaLink) => (
                      <Pill tone={l.active ? 'success' : 'warning'}>
                        {l.active ? 'Ativo' : 'Revogado'}
                      </Pill>
                    )}
                  />
                  <Column
                    header="Ações"
                    body={(l: PortariaLink) => (
                      <RowActions>
                        {l.active ? (
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => setPending({ action: 'revoke', link: l })}
                          >
                            Revogar
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => setPending({ action: 'reactivate', link: l })}
                          >
                            Reativar
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => setPending({ action: 'delete', link: l })}
                        >
                          Excluir
                        </Button>
                      </RowActions>
                    )}
                  />
                </Table>
                <Pagination
                  page={data.page}
                  pages={data.pages}
                  onChange={(p) => setSearch({ page: p })}
                />
              </Panel>
            </Spaced>
          </>
        )}
      </QueryState>

      {pending && copy && (
        <ConfirmDialog
          open
          title={copy.title}
          confirmLabel={copy.button}
          tone={copy.danger ? 'danger' : 'default'}
          loading={act.isPending}
          onConfirm={() => act.mutate(pending)}
          onCancel={() => setPending(null)}
        >
          <p>
            {copy.text} <br />
            <small>{pending.link.house_label}</small>
          </p>
        </ConfirmDialog>
      )}
    </>
  )
}
