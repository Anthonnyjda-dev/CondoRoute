import styled from 'styled-components'

export const Shell = styled.div`
  min-height: 100vh;
  display: flex;

  @media (max-width: ${({ theme }) => theme.bp.md}) {
    flex-direction: column;
  }
`

export const SkipLink = styled.a`
  position: absolute;
  left: 8px;
  top: -48px;
  z-index: 100;
  padding: 8px 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.ink};
  border: 1px solid ${({ theme }) => theme.colors.border};
  &:focus {
    top: 8px;
  }
`

export const Sidebar = styled.aside`
  width: 244px;
  flex-shrink: 0;
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  flex-direction: column;
  padding: ${({ theme }) => theme.space(6)} ${({ theme }) => theme.space(4)};
  background: ${({ theme }) => theme.colors.sidebar};
  color: ${({ theme }) => theme.colors.sidebarInk};

  @media (max-width: ${({ theme }) => theme.bp.md}) {
    position: static;
    width: 100%;
    height: auto;
    padding: ${({ theme }) => theme.space(3)} ${({ theme }) => theme.space(4)};
  }
`

export const SidebarTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const MenuButton = styled.button`
  display: none;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.sidebarLine};
  background: transparent;
  color: ${({ theme }) => theme.colors.sidebarInk};

  @media (max-width: ${({ theme }) => theme.bp.md}) {
    display: inline-grid;
  }
`

export const SidebarBody = styled.div<{ $open: boolean }>`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;

  @media (max-width: ${({ theme }) => theme.bp.md}) {
    display: ${({ $open }) => ($open ? 'flex' : 'none')};
    margin-top: ${({ theme }) => theme.space(3)};
  }
`

export const Caption = styled.p`
  margin: ${({ theme }) => theme.space(8)} ${({ theme }) => theme.space(3)} ${({ theme }) => theme.space(3)};
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.2px;
  color: #8397a7;

  @media (max-width: ${({ theme }) => theme.bp.md}) {
    margin-top: ${({ theme }) => theme.space(2)};
  }
`

export const Nav = styled.nav`
  display: grid;
  gap: ${({ theme }) => theme.space(1)};

  a {
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.space(3)};
    padding: ${({ theme }) => theme.space(3)} ${({ theme }) => theme.space(3)};
    border-radius: ${({ theme }) => theme.radius.md};
    color: ${({ theme }) => theme.colors.sidebarInk};
    font-weight: 600;
    transition:
      background ${({ theme }) => theme.motion.fast},
      color ${({ theme }) => theme.motion.fast};
  }
  a:hover {
    text-decoration: none;
    background: color-mix(in srgb, ${({ theme }) => theme.colors.sidebarActiveBg} 55%, transparent);
    color: #ffffff;
  }
  a[aria-current='page'] {
    background: ${({ theme }) => theme.colors.sidebarActiveBg};
    color: ${({ theme }) => theme.colors.sidebarActiveInk};
  }
`

export const Account = styled.div`
  margin-top: auto;
  padding: ${({ theme }) => theme.space(4)} ${({ theme }) => theme.space(2)} 0;
  border-top: 1px solid ${({ theme }) => theme.colors.sidebarLine};

  .name {
    font-weight: 700;
    color: #ffffff;
    overflow-wrap: anywhere;
  }
  .role {
    display: block;
    margin-top: 2px;
    font-size: 12px;
    color: #9fb2c0;
  }
  button {
    display: inline-flex;
    align-items: center;
    gap: ${({ theme }) => theme.space(2)};
    margin-top: ${({ theme }) => theme.space(3)};
    padding: ${({ theme }) => theme.space(1.5)} 0;
    border: 0;
    background: none;
    font-weight: 600;
    color: #a8e5d0;
  }
  button:hover {
    color: #ffffff;
  }

  @media (max-width: ${({ theme }) => theme.bp.md}) {
    margin-top: ${({ theme }) => theme.space(4)};
  }
`

export const Main = styled.main`
  flex: 1;
  min-width: 0;
  padding: ${({ theme }) => theme.space(8)} clamp(16px, 4vw, 52px);
  display: flex;
  flex-direction: column;

  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    padding-top: ${({ theme }) => theme.space(5)};
  }
`

export const Content = styled.div`
  flex: 1;
  width: 100%;
  max-width: 1180px;
`

export const Footer = styled.footer`
  margin-top: ${({ theme }) => theme.space(10)};
  padding-top: ${({ theme }) => theme.space(4)};
  font-size: 12px;
  color: ${({ theme }) => theme.colors.muted};
`
