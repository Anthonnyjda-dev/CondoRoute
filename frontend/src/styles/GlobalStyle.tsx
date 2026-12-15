import { createGlobalStyle } from 'styled-components'

/**
 * Variáveis de cada tema + reset. Também reaponta as variáveis do tema Lara do
 * PrimeReact para a paleta do CondoRoute, de modo que os componentes do
 * PrimeReact (Dialog, Toast, DataTable...) herdem cores, bordas e foco.
 */
export const GlobalStyle = createGlobalStyle`
  :root,
  :root[data-theme='light'] {
    color-scheme: light;
    --cr-bg: #f3f6f8;
    --cr-surface: #ffffff;
    --cr-surface-alt: #f6f9fb;
    --cr-ink: #142b3c;
    --cr-muted: #5b6e80;
    --cr-line: #e2eaf0;
    --cr-border: #cbd9e2;
    --cr-brand: #063e39;
    --cr-brand-text: #d5eee6;
    --cr-green: #087e65;
    --cr-teal: #0eac82;
    --cr-link: #087e65;
    --cr-sidebar: #102333;
    --cr-sidebar-ink: #aebfcd;
    --cr-sidebar-active-bg: #20423e;
    --cr-sidebar-active-ink: #85f3c5;
    --cr-sidebar-line: #2c4050;
    --cr-success-bg: #e7f8ef;
    --cr-success-ink: #0f6b4d;
    --cr-warning-bg: #fff6e0;
    --cr-warning-ink: #7a4b00;
    --cr-warning-line: #f0d9a0;
    --cr-danger-bg: #fdecea;
    --cr-danger-ink: #a3261b;
    --cr-danger: #c0392b;
    --cr-focus: #0eac82;
    --cr-login-glow: #d4f2df;
  }

  :root[data-theme='dark'] {
    color-scheme: dark;
    --cr-bg: #0b1821;
    --cr-surface: #112330;
    --cr-surface-alt: #162b3a;
    --cr-ink: #e6eef3;
    --cr-muted: #97abba;
    --cr-line: #213746;
    --cr-border: #2f4859;
    --cr-brand: #0a3a35;
    --cr-brand-text: #cfeee4;
    --cr-green: #0a9072;
    --cr-teal: #20c595;
    --cr-link: #4fdcb0;
    --cr-sidebar: #08131b;
    --cr-sidebar-ink: #9fb3c2;
    --cr-sidebar-active-bg: #123a36;
    --cr-sidebar-active-ink: #85f3c5;
    --cr-sidebar-line: #1c3140;
    --cr-success-bg: #11382c;
    --cr-success-ink: #86e6bd;
    --cr-warning-bg: #3a2c0c;
    --cr-warning-ink: #f3cf85;
    --cr-warning-line: #5f4a17;
    --cr-danger-bg: #3d1a17;
    --cr-danger-ink: #ffaba2;
    --cr-danger: #f0776a;
    --cr-focus: #4fdcb0;
    --cr-login-glow: #0f3b34;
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
    --maskbg: rgba(8, 20, 28, 0.55);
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
    -webkit-font-smoothing: antialiased;
  }

  h1, h2, h3, p { margin: 0; }

  a {
    color: ${({ theme }) => theme.colors.link};
    text-decoration: none;
  }
  a:hover { text-decoration: underline; text-underline-offset: 3px; }

  button, input, select, textarea { font: inherit; color: inherit; }
  button { cursor: pointer; }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 2px;
  }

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

  /* Ajustes pontuais dos overlays do PrimeReact. */
  .p-dialog {
    border-radius: ${({ theme }) => theme.radius.lg};
    box-shadow: ${({ theme }) => theme.shadow.overlay};
    border: 1px solid ${({ theme }) => theme.colors.line};
  }
  .p-dialog .p-dialog-header { padding: 20px 24px 8px; background: ${({ theme }) => theme.colors.surface}; color: ${({ theme }) => theme.colors.ink}; }
  .p-dialog .p-dialog-title { font-size: 16px; font-weight: 700; letter-spacing: -0.2px; }
  .p-dialog .p-dialog-content { padding: 8px 24px 20px; background: ${({ theme }) => theme.colors.surface}; color: ${({ theme }) => theme.colors.ink}; }
  .p-dialog .p-dialog-footer { padding: 0 24px 20px; background: ${({ theme }) => theme.colors.surface}; }
  .p-toast.p-toast-bottom-right {
    bottom: 20px;
    right: 20px;
    left: auto;
    width: min(24rem, calc(100vw - 24px));
  }
  .p-toast .p-toast-message {
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink};
    backdrop-filter: none;
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-left: 4px solid ${({ theme }) => theme.colors.teal};
    border-radius: ${({ theme }) => theme.radius.md};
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
