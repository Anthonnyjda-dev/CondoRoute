import styled, { keyframes } from 'styled-components'

const pop = keyframes`
  from { opacity: 0; transform: scale(0.96); }
  to { opacity: 1; transform: none; }
`

export const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: ${({ theme }) => theme.space(5)};
  align-items: start;

  @media (max-width: ${({ theme }) => theme.bp.md}) {
    grid-template-columns: minmax(0, 1fr);
  }
`

/** Painel do QR fica visível enquanto se percorre o formulário (telas largas). */
export const Sticky = styled.div`
  @media (min-width: 901px) {
    position: sticky;
    top: ${({ theme }) => theme.layout.topbar + 20}px;
  }
`

export const Welcome = styled.section`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(4)};
  margin-bottom: ${({ theme }) => theme.space(5)};
  padding: ${({ theme }) => theme.space(5)} ${({ theme }) => theme.space(6)};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.brand};
  color: #ffffff;

  .ic {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    flex-shrink: 0;
    border-radius: ${({ theme }) => theme.radius.lg};
    background: rgba(255, 255, 255, 0.12);
    color: #8af5c9;
  }
  .eyebrow {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.1px;
    color: #9aefd4;
  }
  h2 {
    font-size: 18px;
    letter-spacing: -0.3px;
  }
  p {
    margin-top: 2px;
    color: ${({ theme }) => theme.colors.brandText};
    font-size: 13.5px;
  }
`

/** Etapas numeradas ligadas por uma linha vertical. */
export const Steps = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: ${({ theme }) => theme.space(6)};

  > li {
    position: relative;
    display: grid;
    grid-template-columns: 32px minmax(0, 1fr);
    gap: ${({ theme }) => theme.space(4)};
  }
  > li:not(:last-child)::before {
    content: '';
    position: absolute;
    left: 15px;
    top: 36px;
    bottom: -${({ theme }) => theme.space(6)};
    width: 2px;
    background: ${({ theme }) => theme.colors.line};
  }
  .num {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.accentBg};
    color: ${({ theme }) => theme.colors.accentInk};
    border: 1px solid ${({ theme }) => theme.colors.accentLine};
    font-size: 13px;
    font-weight: 700;
  }
  .step-body {
    min-width: 0;
    display: grid;
    gap: ${({ theme }) => theme.space(2)};
  }
`

export const Summary = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.space(2)};
  padding: ${({ theme }) => theme.space(3)} ${({ theme }) => theme.space(4)};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surfaceAlt};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.muted};

  b {
    color: ${({ theme }) => theme.colors.ink};
  }
  svg {
    width: 14px;
    height: 14px;
  }
`

/* ---------------- Painel do QR ---------------- */

export const QrStage = styled.div`
  display: grid;
  justify-items: center;
  gap: ${({ theme }) => theme.space(4)};
  text-align: center;
`

/** Moldura com marcas de canto, como um visor de leitura. */
export const QrFrame = styled.div`
  position: relative;
  display: grid;
  place-items: center;
  width: min(100%, 264px);
  aspect-ratio: 1;
  padding: ${({ theme }) => theme.space(4)};
  border-radius: ${({ theme }) => theme.radius.xl};
  background: #ffffff; /* o QR é sempre sobre branco, nos dois temas */
  border: 1px solid ${({ theme }) => theme.colors.line};
  box-shadow: ${({ theme }) => theme.shadow.md};

  img {
    width: 100%;
    height: 100%;
    animation: ${pop} 240ms cubic-bezier(0.2, 0.8, 0.2, 1);
    image-rendering: pixelated;
  }
  .corner {
    position: absolute;
    width: 22px;
    height: 22px;
    border: 3px solid ${({ theme }) => theme.colors.primary};
  }
  .tl { top: 8px; left: 8px; border-right: 0; border-bottom: 0; border-top-left-radius: 8px; }
  .tr { top: 8px; right: 8px; border-left: 0; border-bottom: 0; border-top-right-radius: 8px; }
  .bl { bottom: 8px; left: 8px; border-right: 0; border-top: 0; border-bottom-left-radius: 8px; }
  .br { bottom: 8px; right: 8px; border-left: 0; border-top: 0; border-bottom-right-radius: 8px; }
`

export const QrIdle = styled.div`
  display: grid;
  place-items: center;
  width: min(100%, 264px);
  aspect-ratio: 1;
  border: 2px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.xl};
  color: ${({ theme }) => theme.colors.muted};
  background:
    linear-gradient(${({ theme }) => theme.colors.surfaceAlt}, ${({ theme }) => theme.colors.surfaceAlt});

  svg {
    width: 64px;
    height: 64px;
    opacity: 0.55;
  }
`

export const QrCaption = styled.div`
  display: grid;
  gap: 2px;

  strong {
    font-size: 15px;
  }
  span {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.muted};
    max-width: 38ch;
  }
`

export const QrActions = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space(2)};
  width: 100%;

  .row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: ${({ theme }) => theme.space(2)};
  }
  @media (max-width: 420px) {
    .row {
      grid-template-columns: 1fr;
    }
  }
`

export const RowActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.space(2)};
`
