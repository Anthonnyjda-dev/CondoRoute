import styled from 'styled-components'

/**
 * Pele do DataTable do PrimeReact: cabeçalho em caixa-alta pequena, linhas de
 * 56 px, hover sutil e primeira/última coluna alinhadas ao padding do cartão.
 */
export const TableScroll = styled.div`
  overflow-x: auto;

  .p-datatable {
    min-width: 580px;
    font-size: 14px;
  }
  .p-datatable .p-datatable-thead > tr > th {
    background: transparent;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    text-align: left;
    padding: ${({ theme }) => theme.space(3)} ${({ theme }) => theme.space(4)};
    border: 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
    white-space: nowrap;
  }
  .p-datatable .p-datatable-tbody > tr {
    background: transparent;
    color: ${({ theme }) => theme.colors.ink};
    transition: background ${({ theme }) => theme.motion.fast};
  }
  .p-datatable .p-datatable-tbody > tr:hover {
    background: ${({ theme }) => theme.colors.surfaceAlt};
  }
  .p-datatable .p-datatable-tbody > tr > td {
    height: 56px;
    padding: ${({ theme }) => theme.space(2)} ${({ theme }) => theme.space(4)};
    border: 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
    vertical-align: middle;
  }
  .p-datatable .p-datatable-thead > tr > th:first-child,
  .p-datatable .p-datatable-tbody > tr > td:first-child {
    padding-left: ${({ theme }) => theme.space(5)};
  }
  .p-datatable .p-datatable-thead > tr > th:last-child,
  .p-datatable .p-datatable-tbody > tr > td:last-child {
    padding-right: ${({ theme }) => theme.space(5)};
  }
  .p-datatable .p-datatable-tbody > tr:last-child > td {
    border-bottom: 0;
  }
  .p-datatable .p-datatable-emptymessage > td {
    padding: ${({ theme }) => theme.space(8)} ${({ theme }) => theme.space(4)};
  }
  .p-sortable-column:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focus};
    outline-offset: -2px;
  }

  /* Célula em duas linhas (principal + secundária), como nas listas de dados. */
  .cell-main {
    font-weight: 600;
    line-height: 1.3;
  }
  .cell-sub {
    font-size: 12.5px;
    color: ${({ theme }) => theme.colors.muted};
    line-height: 1.3;
  }
  /* Celular: sem largura mínima; colunas secundárias somem e o dado vira sublinha. */
  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    .p-datatable {
      min-width: 0;
    }
    .hide-sm {
      display: none !important;
    }
    .p-datatable .p-datatable-thead > tr > th:first-child,
    .p-datatable .p-datatable-tbody > tr > td:first-child {
      padding-left: ${({ theme }) => theme.space(4)};
    }
    .p-datatable .p-datatable-thead > tr > th:last-child,
    .p-datatable .p-datatable-tbody > tr > td:last-child {
      padding-right: ${({ theme }) => theme.space(4)};
    }
    .p-datatable .p-datatable-thead > tr > th,
    .p-datatable .p-datatable-tbody > tr > td {
      padding-left: ${({ theme }) => theme.space(2)};
      padding-right: ${({ theme }) => theme.space(2)};
    }
  }
  @media (min-width: 641px) {
    .show-sm {
      display: none;
    }
  }
  .cell-actions {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: ${({ theme }) => theme.space(2)};
  }
`
