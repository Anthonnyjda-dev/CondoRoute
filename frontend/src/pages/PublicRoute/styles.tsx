import styled from 'styled-components'

export const Page = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.bg};
`

export const App = styled.main`
  width: 100%;
  max-width: 1050px;
  min-height: 100vh;
  margin: 0 auto;
  background: ${({ theme }) => theme.colors.bg};

  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    max-width: 480px;
  }
`

export const Head = styled.header`
  padding: ${({ theme }) => theme.space(7)} ${({ theme }) => theme.space(8)} ${({ theme }) => theme.space(14)};
  background: ${({ theme }) => theme.colors.brand};
  color: #ffffff;

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: ${({ theme }) => theme.space(6)};
  }
  .status {
    display: inline-block;
    padding: 6px 10px;
    border-radius: ${({ theme }) => theme.radius.pill};
    background: rgba(255, 255, 255, 0.15);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1px;
  }
  h1 {
    margin: ${({ theme }) => theme.space(4)} 0 ${({ theme }) => theme.space(1)};
    font-size: 28px;
    letter-spacing: -0.7px;
    line-height: 1.15;
  }
  p {
    color: ${({ theme }) => theme.colors.brandText};
    font-size: 13px;
  }

  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    padding: ${({ theme }) => theme.space(6)} ${({ theme }) => theme.space(5)} ${({ theme }) => theme.space(14)};
  }
`

export const Content = styled.section`
  padding: 0 ${({ theme }) => theme.space(7)} ${({ theme }) => theme.space(9)};

  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    padding: 0 ${({ theme }) => theme.space(4)} ${({ theme }) => theme.space(7)};
  }
`

export const Destination = styled.div`
  position: relative;
  margin-top: -${({ theme }) => theme.space(9)};
  padding: ${({ theme }) => theme.space(5)};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.overlay};

  .eyebrow {
    font-size: 10.5px;
    font-weight: 800;
    letter-spacing: 1.2px;
    color: ${({ theme }) => theme.colors.link};
  }
  h2 {
    margin: ${({ theme }) => theme.space(2)} 0 ${({ theme }) => theme.space(3)};
    font-size: 20px;
    letter-spacing: -0.4px;
  }
  .line {
    display: flex;
    gap: ${({ theme }) => theme.space(2.5)};
    align-items: flex-start;
    padding: ${({ theme }) => theme.space(2.5)} 0;
    border-top: 1px solid ${({ theme }) => theme.colors.line};
    font-size: 13px;
    color: ${({ theme }) => theme.colors.muted};
  }
  .line svg {
    margin-top: 2px;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.link};
  }
`

export const SectionTitle = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(3)};
  margin: ${({ theme }) => theme.space(6)} 2px ${({ theme }) => theme.space(2.5)};

  h3 {
    font-size: 15px;
  }
  span {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.muted};
  }
`

export const Caption = styled.p`
  margin: ${({ theme }) => theme.space(2.5)} 2px;
  font-size: 12.5px;
  color: ${({ theme }) => theme.colors.muted};
`

export const GpsActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space(2)};

  button {
    flex: 1;
  }
`

export const NavList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space(2.5)};
  margin-bottom: ${({ theme }) => theme.space(4)};

  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    grid-template-columns: 1fr;
  }

  a,
  button {
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.space(3)};
    width: 100%;
    min-height: 64px;
    padding: ${({ theme }) => theme.space(3)};
    text-align: left;
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink};
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radius.lg};
    transition:
      border-color ${({ theme }) => theme.motion.fast},
      background ${({ theme }) => theme.motion.fast};
  }
  a:hover,
  button:hover {
    text-decoration: none;
    border-color: ${({ theme }) => theme.colors.teal};
    background: ${({ theme }) => theme.colors.surfaceAlt};
  }
  .icon {
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.successBg};
    color: ${({ theme }) => theme.colors.successInk};
  }
  .text {
    flex: 1;
    min-width: 0;
  }
  strong,
  small {
    display: block;
  }
  strong {
    font-size: 14px;
  }
  small {
    margin-top: 2px;
    font-size: 12px;
    color: ${({ theme }) => theme.colors.muted};
  }
  .chev {
    color: ${({ theme }) => theme.colors.muted};
  }
`

export const Unavailable = styled.main`
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: ${({ theme }) => theme.space(5)};
  background: ${({ theme }) => theme.colors.bg};

  > div {
    width: 100%;
    max-width: 440px;
    padding: ${({ theme }) => theme.space(8)};
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radius.lg};
    box-shadow: ${({ theme }) => theme.shadow.overlay};
    display: grid;
    gap: ${({ theme }) => theme.space(3)};
  }
  .loading {
    justify-items: center;
  }
  h1 {
    margin-top: ${({ theme }) => theme.space(4)};
    font-size: 24px;
    letter-spacing: -0.5px;
  }
  p {
    color: ${({ theme }) => theme.colors.muted};
    line-height: 1.6;
  }
`
