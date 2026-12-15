import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, DoorOpen, Home, LocateFixed, QrCode } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { AnchorButton, Button } from '../../components/Button'
import { ChoiceCards } from '../../components/ChoiceCards'
import { ConfirmDialog } from '../../components/ConfirmDialog'
import { EmptyState } from '../../components/EmptyState'
import { Notice } from '../../components/Notice'
import { PageHeader } from '../../components/PageHeader'
import { Pagination } from '../../components/Pagination'
import { Panel, Spaced, Stack } from '../../components/Panel'
import { Pill } from '../../components/Pill'
import { QueryState } from '../../components/QueryState'
import { Select } from '../../components/Select'
import { Skeleton, SkeletonGroup, TableSkeleton } from '../../components/Skeleton'
import { Column, Table } from '../../components/Table'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../../contexts/ToastContext'
import { keys, usePortaria } from '../../hooks/queries'
import { errorMessage } from '../../hooks/useErrorMessage'
import { api } from '../../services/api'
import type { PortariaLink } from '../../types/api'
import { formatDateTime, plural } from '../../utils/format'
import { Layout, QrActions, QrCaption, QrFrame, QrIdle, QrStage, RowActions, Steps, Sticky, Summary, Welcome } from './styles'

const PAGE_SIZE = 10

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
  const [imageReady, setImageReady] = useState(false)
  const [pending, setPending] = useState<{ action: LinkAction; link: PortariaLink } | null>(null)
  const generatedLabel = useRef('')
  const qrPanel = useRef<HTMLDivElement>(null)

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

  useEffect(() => setImageReady(false), [created])

  // Em tela estreita o QR fica abaixo do formulário: leva a visão até ele.
  useEffect(() => {
    if (created && window.matchMedia?.('(max-width: 900px)').matches) {
      qrPanel.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
    }
  }, [created])

  const setPageParam = (next: number) => {
    const p = new URLSearchParams(params)
    if (next <= 1) p.delete('page')
    else p.set('page', String(next))
    setParams(p, { replace: true })
  }

  const refresh = () => queryClient.invalidateQueries({ queryKey: keys.portaria })

  const generate = useMutation({
    mutationFn: () => api.createLink(Number(houseId), gateId ? Number(gateId) : null),
    onSuccess: async (link) => {
      const house = houses.find((h) => String(h.id) === houseId)
      generatedLabel.current = house ? `Quadra ${house.block} · Casa ${house.number}` : ''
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

  const copyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url)
      toast.success('Link copiado.')
    } catch {
      toast.error('Não foi possível copiar. Use o botão "Abrir página do entregador".')
    }
  }

  const isPorter = user?.role === 'porter'
  const copy = pending ? confirmCopy[pending.action] : null
  const selectedHouse = houses.find((h) => String(h.id) === houseId)
  const selectedGate = gates.find((g) => String(g.id) === gateId)
  const publicUrl = data && created ? `${data.public_url}/r/${created}` : ''
  const qrSrc = created ? `/qr/${encodeURIComponent(created)}.png` : ''

  return (
    <>
      <PageHeader
        title="Portaria e QR Code"
        subtitle="Selecione condomínio, residência e portaria para gerar o acesso do entregador."
      />
      {isPorter && data && (
        <Welcome>
          <span className="ic">
            <DoorOpen size={22} aria-hidden="true" />
          </span>
          <div>
            <div className="eyebrow">PORTARIA · {data.condos[0]?.name ?? 'CONDOMÍNIO'}</div>
            <h2>Olá, {user?.name}.</h2>
            <p>Escolha a residência, gere o QR Code e acompanhe os acessos do seu condomínio.</p>
          </div>
        </Welcome>
      )}
      <QueryState
        query={query}
        skeleton={
          <SkeletonGroup>
            <Layout>
              <TableSkeleton rows={4} cols={2} />
              <TableSkeleton rows={3} cols={1} />
            </Layout>
          </SkeletonGroup>
        }
      >
        {data && (
          <>
            <Layout>
              <Panel
                title="Nova orientação de entrega"
                subtitle="O QR abre o CondoRoute com Google Maps, Waze, Apple Mapas e mapa interno."
              >
                <form onSubmit={onSubmit}>
                  <Stack $gap={5}>
                    {formError && <Notice tone="danger">{formError}</Notice>}
                    <Steps>
                      <li>
                        <span className="num">1</span>
                        <div className="step-body">
                          <Select
                            label="1. Condomínio"
                            required
                            value={condoId}
                            onChange={(e) => setCondoId(e.target.value)}
                            options={data.condos.map((c) => ({ value: c.id, label: c.name }))}
                          />
                        </div>
                      </li>
                      <li>
                        <span className="num">2</span>
                        <div className="step-body">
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
                        </div>
                      </li>
                      <li>
                        <span className="num">3</span>
                        <div className="step-body">
                          <ChoiceCards
                            legend="3. Portaria de origem"
                            name="gate"
                            value={gateId}
                            onChange={setGateId}
                            columns={1}
                            options={[
                              {
                                value: '',
                                title: 'Usar localização atual do entregador',
                                description: 'O mapa parte de onde ele estiver',
                                icon: LocateFixed,
                              },
                              ...gates.map((g) => ({
                                value: String(g.id),
                                title: g.name,
                                description: 'Origem fixa na portaria',
                                icon: DoorOpen,
                              })),
                            ]}
                          />
                        </div>
                      </li>
                    </Steps>

                    {selectedHouse && (
                      <Summary aria-label="Resumo da orientação">
                        <Home aria-hidden="true" />
                        <b>Quadra {selectedHouse.block} · Casa {selectedHouse.number}</b>
                        <ArrowRight aria-hidden="true" />
                        <span>{selectedGate ? selectedGate.name : 'Localização do entregador'}</span>
                      </Summary>
                    )}

                    <Notice tone="warning">
                      O endereço correto não garante que o aplicativo externo reconheça as ruas
                      internas.
                    </Notice>
                    <Button
                      type="submit"
                      intent="generate"
                      size="lg"
                      fullWidth
                      disabled={!houseId}
                      loading={generate.isPending}
                    >
                      Gerar QR seguro
                    </Button>
                    {data.houses.length === 0 && (
                      <EmptyState icon={Home} title="Nenhuma residência disponível." bare>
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

              <Sticky ref={qrPanel}>
                <Panel title="QR para o entregador" subtitle="Mostre na tela ou baixe a imagem.">
                  <QrStage aria-live="polite">
                    {generate.isPending ? (
                      <SkeletonGroup label="Gerando QR Code">
                        <Skeleton width={264} height={264} radius={16} style={{ maxWidth: '100%' }} />
                      </SkeletonGroup>
                    ) : created ? (
                      <>
                        <QrFrame>
                          {!imageReady && <Skeleton width="100%" height="100%" radius={8} />}
                          <img
                            src={qrSrc}
                            alt="QR Code do endereço"
                            onLoad={() => setImageReady(true)}
                            style={imageReady ? undefined : { position: 'absolute', opacity: 0, width: 1, height: 1 }}
                          />
                          <span className="corner tl" />
                          <span className="corner tr" />
                          <span className="corner bl" />
                          <span className="corner br" />
                        </QrFrame>
                        <QrCaption>
                          <strong>QR Code gerado</strong>
                          <span>
                            {generatedLabel.current ? `${generatedLabel.current}. ` : ''}
                            Abra a página pública em um endereço acessível ao celular.
                          </span>
                        </QrCaption>
                        <QrActions>
                          <div className="row">
                            <AnchorButton intent="download" href={qrSrc} download="condoroute-qr.png">
                              Baixar QR
                            </AnchorButton>
                            <Button intent="copy" onClick={() => copyLink(publicUrl)}>
                              Copiar link
                            </Button>
                          </div>
                          <AnchorButton intent="external" fullWidth href={publicUrl} target="_blank" rel="noopener">
                            Abrir página do entregador
                          </AnchorButton>
                        </QrActions>
                      </>
                    ) : (
                      <>
                        <QrIdle>
                          <QrCode aria-hidden="true" />
                        </QrIdle>
                        <QrCaption>
                          <strong>Pronto para gerar</strong>
                          <span>Selecione o condomínio e o destino.</span>
                        </QrCaption>
                      </>
                    )}
                  </QrStage>
                </Panel>
              </Sticky>
            </Layout>

            <Spaced>
              <Panel
                title="Links gerados"
                subtitle="Revogue, reative ou exclua os acessos já emitidos."
                aside={<Pill>{plural(data.total, 'registro', 'registros')}</Pill>}
                flush
                footer={
                  <Pagination
                    label="Paginação de links"
                    page={data.page}
                    pages={data.pages}
                    total={data.total}
                    pageSize={PAGE_SIZE}
                    onChange={setPageParam}
                  />
                }
              >
                <Table<PortariaLink>
                  rows={data.links}
                  label="Links gerados"
                  emptyText="Nenhum link gerado."
                  emptyHint="Os QR Codes que você gerar aparecem aqui."
                >
                  <Column
                    field="house_label"
                    header="Residência"
                    body={(l: PortariaLink) => (
                      <>
                        <div className="cell-main">{l.house_label}</div>
                        <div className="cell-sub show-sm">{formatDateTime(l.created_at)}</div>
                      </>
                    )}
                  />
                  <Column
                    header="Data"
                    className="hide-sm"
                    headerClassName="hide-sm"
                    body={(l: PortariaLink) => formatDateTime(l.created_at)}
                  />
                  <Column
                    header="Status"
                    body={(l: PortariaLink) => (
                      <Pill tone={l.active ? 'success' : 'danger'} dot>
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
                            intent="revoke"
                            collapseLabel
                            onClick={() => setPending({ action: 'revoke', link: l })}
                          >
                            Revogar
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            intent="reactivate"
                            collapseLabel
                            onClick={() => setPending({ action: 'reactivate', link: l })}
                          >
                            Reativar
                          </Button>
                        )}
                        <Button
                          size="sm"
                          intent="delete"
                          collapseLabel
                          onClick={() => setPending({ action: 'delete', link: l })}
                        >
                          Excluir
                        </Button>
                      </RowActions>
                    )}
                  />
                </Table>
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
          intent={pending.action}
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
