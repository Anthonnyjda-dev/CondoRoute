import styled from 'styled-components'

export const Details = styled.dl`
  margin: 0;
  display: grid;
  gap: ${({ theme }) => theme.space(2)};

  div {
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: ${({ theme }) => theme.space(3)};
    padding: ${({ theme }) => theme.space(2)} 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
  }
  dt {
    color: ${({ theme }) => theme.colors.muted};
    font-size: 13px;
  }
  dd {
    margin: 0;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
`

export const Confirm = styled.label`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.space(3)};
  font-weight: 600;
  cursor: pointer;

  input {
    width: 18px;
    height: 18px;
    margin-top: 2px;
    accent-color: ${({ theme }) => theme.colors.danger};
  }
`
