import { Skeleton, SkeletonGroup } from '.'
import { Card, Grid, Row } from './styles'

/** Faixa de KPIs. */
export function MetricsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <SkeletonGroup>
      <Grid $min={220}>
        {Array.from({ length: count }, (_, i) => (
          <Card key={i}>
            <Skeleton width="45%" height={12} />
            <Skeleton width="30%" height={28} radius={8} />
            <Skeleton width="60%" height={11} />
          </Card>
        ))}
      </Grid>
    </SkeletonGroup>
  )
}

/** Linhas de tabela. */
export function TableSkeleton({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <SkeletonGroup>
      <Card>
        <Skeleton width="28%" height={16} />
        {Array.from({ length: rows }, (_, r) => (
          <Row key={r}>
            {Array.from({ length: cols }, (_, c) => (
              <Skeleton key={c} width={`${100 / cols}%`} height={14} />
            ))}
          </Row>
        ))}
      </Card>
    </SkeletonGroup>
  )
}

/** Grade de cartões (lista de condomínios, portarias). */
export function CardGridSkeleton({ count = 6, min = 300 }: { count?: number; min?: number }) {
  return (
    <SkeletonGroup>
      <Grid $min={min}>
        {Array.from({ length: count }, (_, i) => (
          <Card key={i}>
            <Row>
              <Skeleton width={40} height={40} radius={10} />
              <div style={{ flex: 1, display: 'grid', gap: 8 }}>
                <Skeleton width="70%" height={14} />
                <Skeleton width="40%" height={11} />
              </div>
            </Row>
            <Skeleton height={32} radius={8} />
          </Card>
        ))}
      </Grid>
    </SkeletonGroup>
  )
}

/** Formulário/detalhe. */
export function FormSkeleton({ fields = 3 }: { fields?: number }) {
  return (
    <SkeletonGroup>
      <Card>
        <Skeleton width="35%" height={16} />
        {Array.from({ length: fields }, (_, i) => (
          <div key={i} style={{ display: 'grid', gap: 8 }}>
            <Skeleton width="22%" height={12} />
            <Skeleton height={40} radius={8} />
          </div>
        ))}
      </Card>
    </SkeletonGroup>
  )
}
