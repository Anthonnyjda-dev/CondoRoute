import { Block, Group } from './styles'
import type { SkeletonProps } from './types'

/** Bloco com brilho animado; ocupa o lugar do conteúdo que ainda carrega. */
export function Skeleton({ width = '100%', height = 14, radius = 6, style }: SkeletonProps) {
  return <Block aria-hidden="true" style={{ width, height, borderRadius: radius, ...style }} />
}

interface SkeletonGroupProps {
  label?: string
  children: React.ReactNode
}

/**
 * Agrupa skeletons: anuncia "carregando" uma vez e só aparece após 160 ms,
 * evitando o piscar em respostas rápidas (Fluid Functionalism).
 */
export function SkeletonGroup({ label = 'Carregando', children }: SkeletonGroupProps) {
  return (
    <Group role="status" aria-busy="true" aria-label={label}>
      {children}
    </Group>
  )
}

export { MetricsSkeleton, TableSkeleton, CardGridSkeleton, FormSkeleton } from './variants'
