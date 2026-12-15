import styled from 'styled-components'

export const Footer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.space(2)};
`

export const Body = styled.div`
  font-size: 14px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.ink};
  display: grid;
  gap: ${({ theme }) => theme.space(3)};
`
