import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Gap, Nav, PageButton } from './styles'
import type { PaginationProps } from './types'

/** Números a exibir: 1 … p-1 p p+1 … n (sempre a primeira e a última). */
export function pageItems(page: number, pages: number): (number | 'gap')[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1)
  const items: (number | 'gap')[] = [1]
  const start = Math.max(2, page - 1)
  const end = Math.min(pages - 1, page + 1)
  if (start > 2) items.push('gap')
  for (let n = start; n <= end; n++) items.push(n)
  if (end < pages - 1) items.push('gap')
  items.push(pages)
  return items
}

/**
 * Paginação numerada: página atual destacada, anterior/próxima, intervalo de
 * registros e versão compacta no celular. Só renderiza o seletor se há mais
 * de uma página, mas sempre informa o total.
 */
export function Pagination({ page, pages, total, pageSize, onChange, label }: PaginationProps) {
  if (total === 0) return null
  const from = (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)
  return (
    <Nav aria-label={label}>
      <span className="info" aria-live="polite">
        Mostrando <b>{from}</b>–<b>{to}</b> de <b>{total}</b>
      </span>
      <div className="controls">
        <PageButton
          type="button"
          className="step"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          aria-label="Página anterior"
        >
          <ChevronLeft aria-hidden="true" />
          <span className="text">Anterior</span>
        </PageButton>
        {pageItems(page, pages).map((item, i) =>
          item === 'gap' ? (
            <Gap key={`gap-${i}`} className="gap" aria-hidden="true">
              …
            </Gap>
          ) : (
            <PageButton
              key={item}
              type="button"
              className="num"
              aria-current={item === page ? 'page' : undefined}
              aria-label={`Página ${item}`}
              onClick={() => item !== page && onChange(item)}
            >
              {item}
            </PageButton>
          ),
        )}
        <span className="compact">
          Página {page} de {pages}
        </span>
        <PageButton
          type="button"
          className="step"
          disabled={page >= pages}
          onClick={() => onChange(page + 1)}
          aria-label="Próxima página"
        >
          <span className="text">Próxima</span>
          <ChevronRight aria-hidden="true" />
        </PageButton>
      </div>
    </Nav>
  )
}
