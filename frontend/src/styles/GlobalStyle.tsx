import { createGlobalStyle } from 'styled-components'

/**
 * Paletas dos dois temas + reset + ajustes dos overlays do PrimeReact.
 *
 * O tema escuro não é uma inversão: usa superfícies em degraus (fundo <
 * cartão < elevado), bordas mais claras que o fundo, botões primários
 * invertidos (verde claro com texto escuro) e sombras mais densas.
 */
export const GlobalStyle = createGlobalStyle`
  :root,
  :root[data-theme='light'] {
    color-scheme: light;
    --cr-bg: #f1f5f7;
    --cr-surface: #ffffff;
    --cr-surface-alt: #f6f9fa;
    --cr-sunken: #e9eff3;
    --cr-ink: #10283a;
    --cr-muted: #586d7e;
    --cr-line: #e1e9ee;
    --cr-border: #cdd9e1;
    --cr-border-strong: #94a9b8;

    --cr-brand: #063e39;
    --cr-brand-text: #d5eee6;
    --cr-green: #087e65;
    --cr-teal: #0eac82;
    --cr-link: #087e65;

    --cr-primary: #087e65;
    --cr-primary-hover: #066a55;
    --cr-primary-ink: #ffffff;
    --cr-save: #17803d;
    --cr-save-hover: #126a32;
    --cr-save-ink: #ffffff;
    --cr-accent-bg: #e2f5ee;
    --cr-accent-hover: #d1eee3;
    --cr-accent-ink: #0a6a56;
    --cr-accent-line: #b6e2d3;
    --cr-danger: #c0392b;
    --cr-danger-hover: #a52f22;
    --cr-danger-bg: #fdecea;
    --cr-danger-ink: #a3261b;
    --cr-danger-line: #f1b9b3;

    --cr-sidebar: #0f2231;
    --cr-sidebar-ink: #b4c4d1;
    --cr-sidebar-muted: #7f93a3;
    --cr-sidebar-hover: rgba(255, 255, 255, 0.06);
    --cr-sidebar-active-bg: #1c423e;
    --cr-sidebar-active-ink: #8af5c9;
    --cr-sidebar-line: #223a4d;

    --cr-success-bg: #e5f7ee;
    --cr-success-ink: #0f6b4d;
    --cr-warning-bg: #fff6e0;
    --cr-warning-ink: #7a4b00;
    --cr-warning-line: #efd79b;
    --cr-info-bg: #e8f1f7;
    --cr-info-ink: #1f5c82;

    --cr-tooltip-bg: #10283a;
    --cr-tooltip-ink: #f1f5f7;
    --cr-focus: #0eac82;
    --cr-overlay: rgba(10, 24, 34, 0.5);
    --cr-login-glow: #d4f2df;

    --cr-shadow-sm: 0 1px 2px rgba(16, 40, 58, 0.06);
    --cr-shadow-md: 0 4px 14px rgba(16, 40, 58, 0.08);
    --cr-shadow-lg: 0 16px 40px rgba(16, 40, 58, 0.18);
  }

  :root[data-theme='dark'] {
    color-scheme: dark;
    --cr-bg: #07131b;
    --cr-surface: #0e202c;
    --cr-surface-alt: #132a39;
    --cr-sunken: #0a1a24;
    --cr-ink: #e7eff4;
    --cr-muted: #8fa5b5;
    --cr-line: #1c3444;
    --cr-border: #2b4658;
    --cr-border-strong: #53738a;

    --cr-brand: #0a3a35;
    --cr-brand-text: #cfeee4;
    --cr-green: #14a07f;
    --cr-teal: #28cc9d;
    --cr-link: #4fdcb0;

    --cr-primary: #22c196;
    --cr-primary-hover: #3bd4aa;
    --cr-primary-ink: #03211a;
    --cr-save: #43c471;
    --cr-save-hover: #5ad685;
    --cr-save-ink: #04210f;
    --cr-accent-bg: #123b34;
    --cr-accent-hover: #17483f;
    --cr-accent-ink: #78e8c4;
    --cr-accent-line: #1f5a4c;
    --cr-danger: #d94a3a;
    --cr-danger-hover: #e55f50;
    --cr-danger-bg: #3a1916;
    --cr-danger-ink: #ffa89d;
    --cr-danger-line: #6d2c26;

    --cr-sidebar: #050f16;
    --cr-sidebar-ink: #a3b6c4;
    --cr-sidebar-muted: #6d8394;
    --cr-sidebar-hover: rgba(255, 255, 255, 0.05);
    --cr-sidebar-active-bg: #11352f;
    --cr-sidebar-active-ink: #8af5c9;
    --cr-sidebar-line: #16293a;

    --cr-success-bg: #11382c;
    --cr-success-ink: #86e6bd;
    --cr-warning-bg: #36290b;
    --cr-warning-ink: #f3cf85;
    --cr-warning-line: #5a4616;
    --cr-info-bg: #12303f;
    --cr-info-ink: #8cc7e8;

    --cr-tooltip-bg: #e7eff4;
    --cr-tooltip-ink: #0b1821;
    --cr-focus: #4fdcb0;
    --cr-overlay: rgba(2, 8, 12, 0.66);
    --cr-login-glow: #0f3b34;

    --cr-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.35);
    --cr-shadow-md: 0 6px 18px rgba(0, 0, 0, 0.4);
    --cr-shadow-lg: 0 18px 48px rgba(0, 0, 0, 0.6);
  }

  /* Troca de tema suave: só enquanto o atributo existe (ver ThemeContext). */
  :root[data-theme-switching] body,
  :root[data-theme-switching] body *,
  :root[data-theme-switching] body *::before,
  :root[data-theme-switching] body *::after {
    transition:
      background-color 240ms ease,
      border-color 240ms ease,
      color 240ms ease,
      box-shadow 240ms ease !important;
  }

  /* PrimeReact (tema Lara) apontado para os tokens do CondoRoute. */
  :root[data-theme] {
    --font-family: ${({ theme }) => theme.font.family};
    --primary-color: var(--cr-green);
    --primary-color-text: #ffffff;
    --text-color: var(--cr-ink);
    --text-color-secondary: var(--cr-muted);
    --surface-ground: var(--cr-bg);
    --surface-card: var(--cr-surface);
    --surface-overlay: var(--cr-surface);
    --surface-border: var(--cr-line);
    --surface-hover: var(--cr-surface-alt);
    --surface-a: var(--cr-surface);
    --surface-b: var(--cr-surface-alt);
    --surface-c: var(--cr-surface-alt);
    --surface-d: var(--cr-line);
    --surface-e: var(--cr-surface);
    --surface-f: var(--cr-surface);
    --surface-0: var(--cr-surface);
    --surface-50: var(--cr-surface-alt);
    --surface-100: var(--cr-surface-alt);
    --surface-200: var(--cr-line);
    --surface-300: var(--cr-border);
    --focus-ring: 0 0 0 2px var(--cr-surface), 0 0 0 4px var(--cr-focus);
    --maskbg: var(--cr-overlay);
    --highlight-bg: var(--cr-sidebar-active-bg);
    --highlight-text-color: var(--cr-sidebar-active-ink);
    --border-radius: 8px;
  }

  *, *::before, *::after { box-sizing: border-box; }
  html { -webkit-text-size-adjust: 100%; }

  body {
    margin: 0;
    background: ${({ theme }) => theme.colors.bg};
    color: ${({ theme }) => theme.colors.ink};
    font-family: ${({ theme }) => theme.font.family};
    font-size: 14px;
    line-height: 1.5;
    font-feature-settings: 'cv11', 'ss03';
    -webkit-font-smoothing: antialiased;
  }

  h1, h2, h3, h4, p { margin: 0; }

  a { color: ${({ theme }) => theme.colors.link}; text-decoration: none; }
  a:hover { text-decoration: underline; text-underline-offset: 3px; }

  button, input, select, textarea { font: inherit; color: inherit; }
  button { cursor: pointer; }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 2px;
  }

  ::selection { background: color-mix(in srgb, ${({ theme }) => theme.colors.teal} 35%, transparent); }

  /* Barras de rolagem discretas */
  * { scrollbar-width: thin; scrollbar-color: ${({ theme }) => theme.colors.border} transparent; }

  .sr-only {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }

  /* ---- Diálogos (PrimeReact): entrada 240 ms com leve escala, saída 120 ms ---- */
  .p-dialog-mask { backdrop-filter: blur(3px); background: ${({ theme }) => theme.colors.overlay}; }
  .p-dialog-mask.p-component-overlay-enter { animation: cr-fade-in 160ms ease-out; }
  .p-dialog-mask.p-component-overlay-leave { animation: cr-fade-out 120ms ease-in forwards; }
  .p-dialog {
    border-radius: ${({ theme }) => theme.radius.xl};
    box-shadow: ${({ theme }) => theme.shadow.overlay};
    border: 1px solid ${({ theme }) => theme.colors.line};
    background: ${({ theme }) => theme.colors.surface};
    max-height: 92vh;
  }
  .p-dialog.p-dialog-enter-active { animation: cr-dialog-in 240ms cubic-bezier(0.2, 0.8, 0.2, 1); }
  .p-dialog.p-dialog-exit-active { animation: cr-dialog-out 120ms ease-in forwards; }
  .p-dialog .p-dialog-header { padding: 22px 24px 6px; background: transparent; color: ${({ theme }) => theme.colors.ink}; }
  .p-dialog .p-dialog-title { font-size: 17px; font-weight: 700; letter-spacing: -0.3px; }
  .p-dialog .p-dialog-header-icon {
    width: 32px; height: 32px; border-radius: ${({ theme }) => theme.radius.md};
    color: ${({ theme }) => theme.colors.muted};
    transition: background 160ms, color 160ms;
  }
  .p-dialog .p-dialog-header-icon:hover { background: ${({ theme }) => theme.colors.surfaceAlt}; color: ${({ theme }) => theme.colors.ink}; }
  .p-dialog .p-dialog-content { padding: 8px 24px 22px; background: transparent; color: ${({ theme }) => theme.colors.ink}; }
  .p-dialog .p-dialog-footer { padding: 14px 24px 20px; background: ${({ theme }) => theme.colors.surfaceAlt}; border-top: 1px solid ${({ theme }) => theme.colors.line}; }

  @keyframes cr-fade-in { from { opacity: 0 } to { opacity: 1 } }
  @keyframes cr-fade-out { from { opacity: 1 } to { opacity: 0 } }
  @keyframes cr-dialog-in { from { opacity: 0; transform: translateY(10px) scale(0.97) } to { opacity: 1; transform: none } }
  @keyframes cr-dialog-out { from { opacity: 1; transform: none } to { opacity: 0; transform: translateY(6px) scale(0.98) } }

  /* ---- Toasts ---- */
  .p-toast.p-toast-bottom-right {
    bottom: 20px; right: 20px; left: auto;
    width: min(24rem, calc(100vw - 24px));
  }
  .p-toast .p-toast-message {
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink};
    backdrop-filter: none;
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-left: 4px solid ${({ theme }) => theme.colors.teal};
    border-radius: ${({ theme }) => theme.radius.lg};
    box-shadow: ${({ theme }) => theme.shadow.overlay};
  }
  .p-toast .p-toast-message.p-toast-message-error { border-left-color: ${({ theme }) => theme.colors.danger}; }
  .p-toast .p-toast-message.p-toast-message-info { border-left-color: ${({ theme }) => theme.colors.muted}; }
  .p-toast .p-toast-message .p-toast-message-content { padding: 12px 14px; align-items: center; }
  .p-toast .p-toast-message .p-toast-message-text { margin: 0 0 0 10px; }
  .p-toast .p-toast-message .p-toast-detail { margin: 0; font-size: 13.5px; color: ${({ theme }) => theme.colors.ink}; }
  .p-toast .p-toast-message .p-toast-message-icon { font-size: 1.1rem; width: 1.1rem; height: 1.1rem; color: ${({ theme }) => theme.colors.teal}; }
  .p-toast .p-toast-message.p-toast-message-error .p-toast-message-icon { color: ${({ theme }) => theme.colors.danger}; }
  .p-toast .p-toast-message .p-toast-icon-close { color: ${({ theme }) => theme.colors.muted}; width: 28px; height: 28px; }
`
