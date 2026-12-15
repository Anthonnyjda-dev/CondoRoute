import { Link } from 'react-router-dom'
import { LinkButton } from '../../components/Button'
import { EmptyState } from '../../components/EmptyState'
import { Metric, MetricGrid } from '../../components/Metric'
import { Notice } from '../../components/Notice'
import { Columns, Inset, Panel } from '../../components/Panel'
import { PageHeader } from '../../components/PageHeader'
import { QueryState } from '../../components/QueryState'
import { Column, Table } from '../../components/Table'
import { useDashboard } from '../../hooks/queries'
import type { CondoRow } from '../../types/api'
import { Hero, Steps } from './styles'

export function DashboardPage() {
  const query = useDashboard()
  const data = query.data

  return (
    <>
      <PageHeader
        title="Visão geral"
        subtitle="Acompanhe os condomínios cadastrados e os acessos gerados."
      />
      <Hero>
        <div>
          <div className="eyebrow">CENTRAL DE OPERAÇÕES</div>
          <h2>Orientação mais simples, do portão à casa.</h2>
          <p>Gerencie residências, portarias e QR Codes em um único lugar.</p>
        </div>
        <LinkButton to="/portaria" variant="inverse">
          Gerar QR Code
        </LinkButton>
      </Hero>

      <QueryState query={query}>
        {data && (
          <>
            <MetricGrid>
              <Metric label="Condomínios" value={data.totals.condos} note="Com acesso à sua conta" />
              <Metric label="Residências" value={data.totals.houses} note="Destinos cadastrados" />
              <Metric label="Portarias" value={data.totals.gates} note="Origens configuradas" />
              <Metric label="QR recentes" value={data.totals.recent_links} note="Últimos registros" />
            </MetricGrid>

            <Columns $ratio="minmax(0, 1.6fr) minmax(0, 1fr)">
              <Panel
                title="Condomínios cadastrados"
                flush
                aside={<Link to="/manage">Gerenciar →</Link>}
              >
                {data.condos.length > 0 ? (
                  <Table<CondoRow>
                    rows={data.condos}
                    label="Condomínios cadastrados"
                    emptyText="Nenhum condomínio cadastrado."
                  >
                    <Column field="name" header="Condomínio" body={(c: CondoRow) => <b>{c.name}</b>} />
                    <Column field="houses" header="Residências" />
                    <Column field="gates" header="Portarias" />
                    <Column
                      header=""
                      body={(c: CondoRow) => <Link to={`/condominios/${c.id}`}>Gerenciar →</Link>}
                    />
                  </Table>
                ) : (
                  <Inset>
                    <EmptyState
                      title="Nenhum condomínio cadastrado."
                      action={
                        <LinkButton to="/manage" size="sm">
                          Cadastrar condomínio
                        </LinkButton>
                      }
                    >
                      Comece registrando seu condomínio real.
                    </EmptyState>
                  </Inset>
                )}
              </Panel>

              <Panel title="Fluxo de trabalho">
                <Steps>
                  <li>
                    <span className="num">01</span>
                    <div>
                      <b>Cadastre o condomínio</b>
                      <p>Informe os dados reais do local.</p>
                    </div>
                  </li>
                  <li>
                    <span className="num">02</span>
                    <div>
                      <b>Adicione portarias e casas</b>
                      <p>Utilize a coordenada de entrada da residência.</p>
                    </div>
                  </li>
                  <li>
                    <span className="num">03</span>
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
