import styled from 'styled-components'

export const TableScroll = styled.div`
  overflow-x: auto;

  .p-datatable {
    min-width: 560px;
    font-size: 14px;
  }
  .p-datatable .p-datatable-thead > tr > th {
    background: ${({ theme }) => theme.colors.surfaceAlt};
    color: ${({ theme }) => theme.colors.muted};
    font-size: 12px;
    font-weight: 600;
    text-align: left;
    padding: ${({ theme }) => theme.space(2.5)} ${({ theme }) => theme.space(4)};
    border: 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
    border-top: 1px solid ${({ theme }) => theme.colors.line};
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
    padding: ${({ theme }) => theme.space(3)} ${({ theme }) => theme.space(4)};
    border: 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
    vertical-align: middle;
  }
  .p-datatable .p-datatable-tbody > tr:last-child > td {
    border-bottom: 0;
  }
  .p-datatable .p-datatable-emptymessage > td {
    text-align: center;
    color: ${({ theme }) => theme.colors.muted};
    padding: ${({ theme }) => theme.space(8)} ${({ theme }) => theme.space(4)};
  }
  .p-sortable-column:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focus};
    outline-offset: -2px;
  }
`
