/**
 * Design tokens do CondoRoute.
 *
 * As cores vêm de variáveis CSS (uma paleta por tema, em `GlobalStyle`), então
 * nenhum componente precisa saber qual tema está ativo. A identidade original
 * é preservada: verde-petróleo #063E39, verdes #087E65 e #0EAC82, texto #142B3C.
 *
 * Papéis de cor dos botões (ver `components/Button`):
 *   primary  → cadastrar / gerar        save   → salvar / aprovar
 *   accent   → editar / reativar        danger → excluir / reprovar / revogar
 *   neutral  → cancelar / voltar / visualizar
 */
const c = (name: string) => `var(--cr-${name})`

export const theme = {
  colors: {
    bg: c('bg'),
    surface: c('surface'),
    surfaceAlt: c('surface-alt'),
    sunken: c('sunken'),
    ink: c('ink'),
    muted: c('muted'),
    line: c('line'),
    border: c('border'),
    borderStrong: c('border-strong'),

    brand: c('brand'),
    brandText: c('brand-text'),
    green: c('green'),
    teal: c('teal'),
    link: c('link'),
    onGreen: '#ffffff',

    primary: c('primary'),
    primaryHover: c('primary-hover'),
    primaryInk: c('primary-ink'),
    save: c('save'),
    saveHover: c('save-hover'),
    saveInk: c('save-ink'),
    accentBg: c('accent-bg'),
    accentHover: c('accent-hover'),
    accentInk: c('accent-ink'),
    accentLine: c('accent-line'),
    danger: c('danger'),
    dangerHover: c('danger-hover'),
    dangerBg: c('danger-bg'),
    dangerInk: c('danger-ink'),
    dangerLine: c('danger-line'),

    sidebar: c('sidebar'),
    sidebarInk: c('sidebar-ink'),
    sidebarMuted: c('sidebar-muted'),
    sidebarHover: c('sidebar-hover'),
    sidebarActiveBg: c('sidebar-active-bg'),
    sidebarActiveInk: c('sidebar-active-ink'),
    sidebarLine: c('sidebar-line'),

    successBg: c('success-bg'),
    successInk: c('success-ink'),
    warningBg: c('warning-bg'),
    warningInk: c('warning-ink'),
    warningLine: c('warning-line'),
    infoBg: c('info-bg'),
    infoInk: c('info-ink'),

    tooltipBg: c('tooltip-bg'),
    tooltipInk: c('tooltip-ink'),
    focus: c('focus'),
    overlay: c('overlay'),
  },
  space: (n: number) => `${n * 4}px`,
  radius: { sm: '6px', md: '8px', lg: '12px', xl: '16px', pill: '999px' },
  shadow: {
    sm: c('shadow-sm'),
    md: c('shadow-md'),
    overlay: c('shadow-lg'),
  },
  // Alturas únicas para qualquer controle (botão, campo, select).
  control: { sm: '32px', md: '40px', lg: '44px' },
  font: {
    family:
      "'Inter Variable', Inter, system-ui, -apple-system, 'Segoe UI', sans-serif",
    mono: "ui-monospace, 'Cascadia Mono', 'SF Mono', Consolas, monospace",
  },
  // Movimento (Fluid Functionalism): rápido e sem bounce no dia a dia; saídas
  // mais curtas que as entradas.
  motion: {
    fast: '80ms cubic-bezier(0.23, 1, 0.32, 1)',
    base: '160ms cubic-bezier(0.23, 1, 0.32, 1)',
    moderate: '160ms cubic-bezier(0.23, 1, 0.32, 1)',
    slow: '240ms cubic-bezier(0.2, 0.8, 0.2, 1)',
    exit: '120ms ease-in',
  },
  layout: { sidebar: 248, sidebarRail: 72, topbar: 60, content: 1200 },
  bp: { md: '900px', sm: '640px' },
} as const

export type AppTheme = typeof theme
