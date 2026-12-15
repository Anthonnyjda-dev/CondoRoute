import styled, { keyframes } from 'styled-components'

export const Shell = styled.div`
  min-height: 100vh;
  display: flex;
`

export const SkipLink = styled.a`
  position: absolute;
  left: 8px;
  top: -48px;
  z-index: 200;
  padding: 8px 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.ink};
  border: 1px solid ${({ theme }) => theme.colors.border};
  &:focus {
    top: 8px;
  }
`

export const Column = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
`

export const Main = styled.main`
  flex: 1;
  width: 100%;
  max-width: ${({ theme }) => theme.layout.content}px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.space(8)} ${({ theme }) => theme.space(8)} ${({ theme }) => theme.space(6)};

  @media (max-width: ${({ theme }) => theme.bp.md}) {
    padding: ${({ theme }) => theme.space(6)} ${({ theme }) => theme.space(5)} ${({ theme }) => theme.space(5)};
  }
  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    padding: ${({ theme }) => theme.space(5)} ${({ theme }) => theme.space(4)} ${({ theme }) => theme.space(4)};
  }
`

const enter = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
`

/** Entrada de página: 220 ms, só opacidade e translateY. */
export const Page = styled.div`
  animation: ${enter} 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
`

export const Footer = styled.footer`
  padding: ${({ theme }) => theme.space(4)} ${({ theme }) => theme.space(8)} ${({ theme }) => theme.space(6)};
  text-align: center;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.muted};
`
