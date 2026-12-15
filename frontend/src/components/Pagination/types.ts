export interface PaginationProps {
  page: number
  pages: number
  /** Total de registros e tamanho da página, para "Mostrando 11–20 de 23". */
  total: number
  pageSize: number
  onChange: (page: number) => void
  /** Nome acessível da navegação (ex.: "Paginação de links"). */
  label: string
}
