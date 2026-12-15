/**
 * Tokens do CondoRoute. As cores vêm das variáveis CSS definidas em
 * `GlobalStyle` (uma paleta por tema), então os componentes não precisam saber
 * qual tema está ativo. A paleta preserva a identidade original do sistema:
 * verde-petróleo #063E39, verdes #087E65 e #0EAC82, texto #142B3C.
 */
export const theme = {
  colors: {
    bg: 'var(--cr-bg)',
    surface: 'var(--cr-surface)',
    surfaceAlt: 'var(--cr-surface-alt)',
    ink: 'var(--cr-ink)',
    muted: 'var(--cr-muted)',
    line: 'var(--cr-line)',
    border: 'var(--cr-border)',
    brand: 'var(--cr-brand)',
    brandText: 'var(--cr-brand-text)',
    green: 'var(--cr-green)',
    teal: 'var(--cr-teal)',
    link: 'var(--cr-link)',
    onGreen: '#ffffff',
    sidebar: 'var(--cr-sidebar)',
    sidebarInk: 'var(--cr-sidebar-ink)',
    sidebarActiveBg: 'var(--cr-sidebar-active-bg)',
    sidebarActiveInk: 'var(--cr-sidebar-active-ink)',
    sidebarLine: 'var(--cr-sidebar-line)',
    successBg: 'var(--cr-success-bg)',
    successInk: 'var(--cr-success-ink)',
    warningBg: 'var(--cr-warning-bg)',
    warningInk: 'var(--cr-warning-ink)',
    warningLine: 'var(--cr-warning-line)',
    dangerBg: 'var(--cr-danger-bg)',
    dangerInk: 'var(--cr-danger-ink)',
    danger: 'var(--cr-danger)',
    focus: 'var(--cr-focus)',
    overlay: 'rgba(8, 20, 28, 0.55)',
  },
  space: (n: number) => `${n * 4}px`,
  radius: { sm: '6px', md: '8px', lg: '12px', pill: '999px' },
  shadow: {
    sm: '0 1px 2px rgba(16, 35, 51, 0.06)',
    overlay: '0 12px 32px rgba(8, 20, 28, 0.22)',
  },
  font: {
    family:
      "'Inter Variable', Inter, system-ui, -apple-system, 'Segoe UI', sans-serif",
    mono: "ui-monospace, 'Cascadia Mono', 'SF Mono', Consolas, monospace",
  },
  // Movimento: curto e sem bounce no dia a dia; mais lento só em diálogos.
  motion: {
    fast: '80ms ease-out',
    moderate: '160ms ease-out',
    slow: '240ms cubic-bezier(0.2, 0.8, 0.2, 1)',
    exit: '120ms ease-in',
  },
  bp: { md: '900px', sm: '640px' },
} as const

export type AppTheme = typeof theme
