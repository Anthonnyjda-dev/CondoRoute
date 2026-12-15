import styled, { keyframes } from 'styled-components'

const rise = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
`

export const Screen = styled.div`
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  background: ${({ theme }) => theme.colors.bg};

  @media (max-width: ${({ theme }) => theme.bp.md}) {
    grid-template-columns: minmax(0, 1fr);
  }
`

/** Painel de marca: verde-petróleo, mensagem curta e um traçado de rota. */
export const Aside = styled.aside`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(8)};
  padding: ${({ theme }) => theme.space(10)};
  background: ${({ theme }) => theme.colors.brand};
  color: #ffffff;
  overflow: hidden;

  h2 {
    max-width: 16ch;
    font-size: 40px;
    line-height: 1.1;
    font-weight: 750;
    letter-spacing: -1.4px;
  }
  .lead {
    margin-top: ${({ theme }) => theme.space(4)};
    max-width: 44ch;
    font-size: 15px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.brandText};
  }
  ul {
    display: grid;
    gap: ${({ theme }) => theme.space(3)};
    margin: 0;
    padding: 0;
    list-style: none;
  }
  li {
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.space(3)};
    font-size: 14px;
    color: ${({ theme }) => theme.colors.brandText};
  }
  li .ic {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: ${({ theme }) => theme.radius.md};
    background: rgba(255, 255, 255, 0.1);
    color: #8af5c9;
  }
  .trace {
    position: absolute;
    right: -30px;
    top: 50%;
    width: 400px;
    opacity: 0.45;
    pointer-events: none;
  }
  .content {
    position: relative;
    z-index: 1;
  }

  @media (max-width: ${({ theme }) => theme.bp.md}) {
    display: none;
  }
`

export const Pane = styled.main`
  position: relative;
  display: grid;
  place-items: center;
  padding: ${({ theme }) => theme.space(8)} ${({ theme }) => theme.space(5)};
  background: radial-gradient(
    circle at 85% 0%,
    var(--cr-login-glow),
    ${({ theme }) => theme.colors.bg} 55%
  );

  .theme {
    position: absolute;
    top: ${({ theme }) => theme.space(5)};
    right: ${({ theme }) => theme.space(5)};
  }
`

export const Card = styled.div`
  width: 100%;
  max-width: 420px;
  animation: ${rise} 280ms cubic-bezier(0.2, 0.8, 0.2, 1);

  h1 {
    margin: ${({ theme }) => theme.space(6)} 0 ${({ theme }) => theme.space(1.5)};
    font-size: 28px;
    letter-spacing: -0.8px;
    line-height: 1.15;
  }
  .brand-mobile {
    display: none;
  }
  @media (max-width: ${({ theme }) => theme.bp.md}) {
    .brand-mobile {
      display: block;
    }
  }
`

export const Lead = styled.p`
  font-size: 14px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.muted};
`

export const Form = styled.form`
  display: grid;
  gap: ${({ theme }) => theme.space(4)};
  margin-top: ${({ theme }) => theme.space(6)};
`

export const DevBanner = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.space(2)};
  padding: ${({ theme }) => theme.space(2.5)} ${({ theme }) => theme.space(3)};
  border: 1px dashed ${({ theme }) => theme.colors.warningLine};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.warningBg};
  color: ${({ theme }) => theme.colors.warningInk};
  font-size: 12.5px;
  line-height: 1.5;

  svg {
    margin-top: 2px;
    flex-shrink: 0;
  }
`

export const Footnote = styled.p`
  margin-top: ${({ theme }) => theme.space(6)};
  font-size: 12.5px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.muted};
`
