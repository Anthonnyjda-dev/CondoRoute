import styled from 'styled-components'

const WIDE = '(min-width: 901px)'

export const Overlay = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 70;
  background: ${({ theme }) => theme.colors.overlay};
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};
  transition: opacity ${({ theme }) => theme.motion.slow};

  @media ${WIDE} {
    display: none;
  }
`

/**
 * Barra lateral. Em telas largas, anima a largura (248 ↔ 72 px); o conteúdo
 * ocupa o espaço liberado porque a coluna ao lado é `flex: 1`. No celular
 * vira uma gaveta que desliza sobre a página.
 *
 * Os ícones ficam sempre a 14 px da borda do item, então não se deslocam
 * durante a transição.
 */
export const Aside = styled.aside<{ $collapsed: boolean; $open: boolean }>`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  background: ${({ theme }) => theme.colors.sidebar};
  color: ${({ theme }) => theme.colors.sidebarInk};
  border-right: 1px solid ${({ theme }) => theme.colors.sidebarLine};
  overflow: hidden;

  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 80;
  width: min(284px, 86vw);
  transform: translateX(${({ $open }) => ($open ? '0' : '-100%')});
  transition:
    transform ${({ theme }) => theme.motion.slow},
    width ${({ theme }) => theme.motion.slow};

  @media ${WIDE} {
    position: sticky;
    height: 100vh;
    transform: none;
    width: ${({ $collapsed, theme }) =>
      `${$collapsed ? theme.layout.sidebarRail : theme.layout.sidebar}px`};
  }

  .brand {
    display: flex;
    align-items: center;
    height: ${({ theme }) => theme.layout.topbar}px;
    padding: 0 ${({ theme }) => theme.space(3)} 0 18px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.sidebarLine};
    flex-shrink: 0;
  }
  .scroll {
    flex: 1;
    min-height: 0;
    overflow-x: hidden;
    overflow-y: auto;
    padding: ${({ theme }) => theme.space(3)};
  }
  .foot {
    flex-shrink: 0;
    padding: ${({ theme }) => theme.space(3)};
    border-top: 1px solid ${({ theme }) => theme.colors.sidebarLine};
  }
`

export const Nav = styled.nav`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2px;
`

/** Grupo de itens. `minmax(0, 1fr)` impede que o rótulo alargue a coluna recolhida. */
export const Group = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2px;
  min-width: 0;
`

export const Caption = styled.p<{ $collapsed: boolean }>`
  position: relative;
  height: 32px;
  display: flex;
  align-items: flex-end;
  padding: 0 14px 6px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.sidebarMuted};
  white-space: nowrap;
  overflow: hidden;

  .text {
    transition: opacity ${({ theme }) => theme.motion.base};
  }
  /* Recolhida: a legenda vira um traço, sem mudar a altura da linha. */
  &::after {
    content: '';
    position: absolute;
    left: 18px;
    right: 18px;
    bottom: 11px;
    height: 1px;
    background: ${({ theme }) => theme.colors.sidebarLine};
    opacity: 0;
    transition: opacity ${({ theme }) => theme.motion.base};
  }
  @media (min-width: 901px) {
    ${({ $collapsed }) =>
      $collapsed
        ? `
      .text { opacity: 0; }
      &::after { opacity: 1; }
    `
        : ''}
  }
`

/** Realce que desliga/liga entre itens (hover) e marca o item ativo. */
export const Glide = styled.span<{ $kind: 'hover' | 'active' }>`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  border-radius: ${({ theme }) => theme.radius.md};
  pointer-events: none;
  background: ${({ theme, $kind }) =>
    $kind === 'active' ? theme.colors.sidebarActiveBg : theme.colors.sidebarHover};
  transition:
    transform ${({ theme }) => theme.motion.base},
    height ${({ theme }) => theme.motion.base},
    opacity ${({ theme }) => theme.motion.base};

  ${({ $kind, theme }) =>
    $kind === 'active'
      ? `
    &::before {
      content: '';
      position: absolute;
      left: 0; top: 10px; bottom: 10px;
      width: 3px;
      border-radius: 0 3px 3px 0;
      background: ${theme.colors.sidebarActiveInk};
    }`
      : ''}
`

export const Link = styled.a`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(3)};
  height: 40px;
  padding: 0 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ theme }) => theme.colors.sidebarInk};
  font-weight: 600;
  white-space: nowrap;
  text-decoration: none;
  overflow: hidden;
  transition: color ${({ theme }) => theme.motion.base};

  &:hover {
    text-decoration: none;
    color: #ffffff;
  }
  &[aria-current='page'] {
    color: ${({ theme }) => theme.colors.sidebarActiveInk};
  }
  &:focus-visible {
    outline-offset: -2px;
  }
  .icon {
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 20px;
    height: 20px;
  }
  .icon svg {
    width: 20px;
    height: 20px;
  }
  .label {
    transition: opacity ${({ theme }) => theme.motion.base};
  }
`

export const Collapse = styled.button<{ $collapsed: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(3)};
  width: 100%;
  height: 40px;
  padding: 0 14px;
  border: 0;
  border-radius: ${({ theme }) => theme.radius.md};
  background: transparent;
  color: ${({ theme }) => theme.colors.sidebarInk};
  font-weight: 600;
  white-space: nowrap;
  transition:
    background ${({ theme }) => theme.motion.base},
    color ${({ theme }) => theme.motion.base};

  &:hover {
    background: ${({ theme }) => theme.colors.sidebarHover};
    color: #ffffff;
  }
  .icon {
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
  }
  .icon svg {
    width: 20px;
    height: 20px;
    transition: transform ${({ theme }) => theme.motion.slow};
    transform: rotate(${({ $collapsed }) => ($collapsed ? '180deg' : '0')});
  }
  @media (max-width: 900px) {
    display: none;
  }
`

/** Esconde os textos quando a barra está recolhida (só em telas largas). */
export const HideWhenCollapsed = styled.span<{ $collapsed: boolean }>`
  transition: opacity ${({ theme }) => theme.motion.base};

  @media (min-width: 901px) {
    ${({ $collapsed }) => ($collapsed ? 'opacity: 0;' : '')}
  }
`
