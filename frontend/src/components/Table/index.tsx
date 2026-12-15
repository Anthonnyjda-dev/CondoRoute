import { DataTable } from 'primereact/datatable'
import { EmptyState } from '../EmptyState'
import { TableScroll } from './styles'
import type { TableProps } from './types'

export { Column } from 'primereact/column'

/**
 * Tabela de dados sobre o DataTable do PrimeReact. A rolagem horizontal fica
 * contida no wrapper, então a página nunca rola de lado no celular.
 */
export function Table<T extends object>({ rows, emptyText, emptyHint, children, label }: TableProps<T>) {
  return (
    <TableScroll>
      <DataTable
        value={rows}
        dataKey="id"
        tableStyle={{ width: '100%' }}
        aria-label={label}
        emptyMessage={
          <EmptyState bare title={emptyText} kind="empty">
            {emptyHint}
          </EmptyState>
        }
      >
        {children}
      </DataTable>
    </TableScroll>
  )
}
