import { ArrowRight, Building2, DoorOpen, Home, QrCode } from 'lucide-react'
import { Link } from 'react-router-dom'
import { LinkButton } from '../../components/Button'
import { Metric, MetricGrid } from '../../components/Metric'
import { Notice } from '../../components/Notice'
import { Columns, Panel } from '../../components/Panel'
import { PageHeader } from '../../components/PageHeader'
import { QueryState } from '../../components/QueryState'
import { MetricsSkeleton, SkeletonGroup, TableSkeleton } from '../../components/Skeleton'
import { Column, Table } from '../../components/Table'
import { useAuth } from '../../contexts/AuthContext'
import { useDashboard } from '../../hooks/queries'
import type { CondoRow } from '../../types/api'
import { plural } from '../../utils/format'
import { CondoName, Steps } from './styles'

function greeting(): string {
  const h = new Date().getHours()
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'
}

export function DashboardPage() {
  const query = useDashboard()
  const { user } = useAuth()
  const data = query.data

  return (
    <>
      <PageHeader
        title="Visão geral"
        subtitle={`${greeting()}, ${user?.name.split(' ')[0] ?? ''}. Acompanhe os condomínios cadastrados e os acessos gerados.`}
        actions={
          <LinkButton to="/portaria" intent="generate" size="lg">
            Gerar QR Code
          </LinkButton>
        }
      />

      <QueryState
        query={query}
        skeleton={
          <SkeletonGroup>
            <MetricsSkeleton />
            <TableSkeleton rows={3} />
          </SkeletonGroup>
        }
      >
        {data && (
          <>
            <MetricGrid>
              <Metric label="Condomínios" value={data.totals.condos} note="Com acesso à sua conta" icon={Building2} tone="teal" />
              <Metric label="Residências" value={data.totals.houses} note="Destinos cadastrados" icon={Home} tone="green" />
              <Metric label="Portarias" value={data.totals.gates} note="Origens configuradas" icon={DoorOpen} tone="info" />
              <Metric label="QR recentes" value={data.totals.recent_links} note="Últimos registros" icon={QrCode} tone="warning" />
            </MetricGrid>

            <Columns $ratio="minmax(0, 1.6fr) minmax(0, 1fr)">
              <Panel
                title="Condomínios cadastrados"
                subtitle={plural(data.condos.length, 'condomínio', 'condomínios')}
                flush
                aside={<Link to="/manage">Ver todos</Link>}
              >
                <Table<CondoRow>
                  rows={data.condos}
                  label="Condomínios cadastrados"
                  emptyText="Nenhum condomínio cadastrado."
                  emptyHint="Comece registrando seu condomínio real."
                >
                  <Column
                    header="Condomínio"
                    body={(c: CondoRow) => (
                      <CondoName>
                        <span className="tile"><Building2 aria-hidden="true" /></span>
                        <span className="cell-main">{c.name}</span>
                      </CondoName>
                    )}
                  />
                  <Column field="houses" header="Residências" />
                  <Column className="hide-sm" headerClassName="hide-sm" field="gates" header="Portarias" />
                  <Column
                    header=""
                    body={(c: CondoRow) => (
                      <div className="cell-actions">
                        <LinkButton
                          to={`/condominios/${c.id}`}
                          intent="neutral"
                          size="sm"
                          icon={<ArrowRight aria-hidden="true" />}
                          aria-label={`Gerenciar ${c.name}`}
                        >
                          Gerenciar
                        </LinkButton>
                      </div>
                    )}
                  />
                </Table>
                {data.condos.length === 0 && (
                  <div style={{ padding: '0 20px 20px', textAlign: 'center' }}>
                    <LinkButton to="/manage" intent="create">
                      Cadastrar condomínio
                    </LinkButton>
                  </div>
                )}
              </Panel>

              <Panel title="Fluxo de trabalho" subtitle="Do cadastro ao QR Code em três passos">
                <Steps>
                  <li>
                    <span className="num">1</span>
                    <div>
                      <b>Cadastre o condomínio</b>
                      <p>Informe os dados reais do local.</p>
                    </div>
                  </li>
                  <li>
                    <span className="num">2</span>
                    <div>
                      <b>Adicione portarias e casas</b>
                      <p>Utilize a coordenada de entrada da residência.</p>
                    </div>
                  </li>
                  <li>
                    <span className="num">3</span>
                    <div>
                      <b>Gere e apresente o QR</b>
                      <p>O entregador escolhe o navegador preferido.</p>
                    </div>
                  </li>
                </Steps>
                <Notice tone="warning">
                  Rotas internas precisam ser verificadas no local. Um ponto correto não garante
                  que as ruas sejam roteáveis.
                </Notice>
              </Panel>
            </Columns>
          </>
        )}
      </QueryState>
    </>
  )
}
