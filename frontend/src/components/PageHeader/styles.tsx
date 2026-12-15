import styled from 'styled-components'

export const Root = styled.header`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(4)};
  margin-bottom: ${({ theme }) => theme.space(6)};

  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    flex-direction: column;
    align-items: stretch;
    margin-bottom: ${({ theme }) => theme.space(5)};
  }
`

export const Heading = styled.div`
  min-width: 0;

  h1 {
    font-size: 26px;
    line-height: 1.2;
    font-weight: 750;
    letter-spacing: -0.7px;
    overflow-wrap: anywhere;
  }
  p {
    margin-top: ${({ theme }) => theme.space(1)};
    font-size: 14px;
    line-height: 1.55;
    color: ${({ theme }) => theme.colors.muted};
    max-width: 66ch;
  }
`

export const Crumbs = styled.nav`
  margin-bottom: ${({ theme }) => theme.space(2)};

  ol {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: ${({ theme }) => theme.space(1.5)};
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.muted};
  }
  li {
    display: inline-flex;
    align-items: center;
    gap: ${({ theme }) => theme.space(1.5)};
  }
  a {
    color: ${({ theme }) => theme.colors.muted};
    font-weight: 500;
  }
  a:hover {
    color: ${({ theme }) => theme.colors.ink};
  }
  [aria-current='page'] {
    color: ${({ theme }) => theme.colors.ink};
    font-weight: 600;
  }
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.space(2)};
  flex-shrink: 0;
`
