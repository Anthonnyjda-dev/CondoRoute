/**
 * Credenciais de TESTE para agilizar o login durante o desenvolvimento.
 *
 * Só funcionam com `npm run dev` (`import.meta.env.DEV`). Em `vite build` o
 * Vite troca `DEV` por `false` e remove este código do pacote, então nenhuma
 * credencial chega à produção (há um teste e uma verificação do `dist/`).
 *
 * Os valores vêm de `frontend/.env.development.local`, que não é versionado
 * (veja `.env.development.example`). Funcionalidade temporária: será removida.
 */
export type LoginArea = 'admin' | 'porter'

export interface DevCredentials {
  email: string
  password: string
}

export function devCredentials(area: LoginArea): DevCredentials | null {
  if (!import.meta.env.DEV) return null
  const env = import.meta.env
  const email = area === 'admin' ? env.VITE_DEV_ADMIN_EMAIL : env.VITE_DEV_PORTER_EMAIL
  const password = area === 'admin' ? env.VITE_DEV_ADMIN_PASSWORD : env.VITE_DEV_PORTER_PASSWORD
  return email && password ? { email: String(email), password: String(password) } : null
}
