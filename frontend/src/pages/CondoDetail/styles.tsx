import styled from 'styled-components'

export const GateList = styled.ul`
  list-style: none;
  margin: ${({ theme }) => theme.space(5)} 0 0;
  padding: 0;
  display: grid;
  gap: ${({ theme }) => theme.space(2)};

  li {
    display: grid;
    gap: 2px;
    padding: ${({ theme }) => theme.space(3)};
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.surfaceAlt};
  }
  small {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.muted};
    font-variant-numeric: tabular-nums;
  }
  .none {
    border-style: dashed;
    background: transparent;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 13px;
  }
`

export const BackLink = styled.p`
  margin-bottom: ${({ theme }) => theme.space(4)};

  a {
    display: inline-flex;
    align-items: center;
    gap: ${({ theme }) => theme.space(1.5)};
  }
`

export const Mono = styled.span`
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 13px;
`
