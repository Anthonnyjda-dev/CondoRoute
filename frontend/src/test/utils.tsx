import type { ReactElement } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ThemeProvider as StyledThemeProvider } from 'styled-components'
import { AuthProvider } from '../contexts/AuthContext'
import { ThemeProvider } from '../contexts/ThemeContext'
import { ToastProvider } from '../contexts/ToastContext'
import { AppRoutes } from '../routes'
import { setCsrfToken } from '../services/http'
import { GlobalStyle } from '../styles/GlobalStyle'
import { theme } from '../styles/theme'
import type { SessionUser } from '../types/api'

export interface Call {
  method: string
  path: string
  body: unknown
  headers: Record<string, string>
}

type Reply = { status?: number; body?: unknown } | unknown
type Handler = Reply | ((call: Call) => Reply)

/**
 * Substitui `fetch` por um roteador em memória. As chaves são
 * `"METHOD /caminho"` (sem query string). Rota não declarada falha o teste.
 */
export function mockApi(routes: Record<string, Handler>) {
  const calls: Call[] = []
  const fn = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(String(input), 'http://localhost')
    const method = (init?.method ?? 'GET').toUpperCase()
    const call: Call = {
      method,
      path: url.pathname + url.search,
      body: init?.body ? JSON.parse(String(init.body)) : undefined,
      headers: (init?.headers ?? {}) as Record<string, string>,
    }
    calls.push(call)
    const handler = routes[`${method} ${url.pathname}`] ?? routes[`${method} ${call.path}`]
    if (handler === undefined) {
      throw new Error(`Requisição sem mock: ${method} ${call.path}`)
    }
    const reply = typeof handler === 'function' ? (handler as (c: Call) => Reply)(call) : handler
    const isEnvelope =
      reply !== null && typeof reply === 'object' && ('status' in reply || 'body' in reply)
    const { status = 200, body } = isEnvelope ? (reply as { status?: number; body?: unknown }) : { body: reply }
    return new Response(body === undefined ? null : JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    })
  })
  vi.stubGlobal('fetch', fn)
  return { calls, fn, find: (method: string, path: string) => calls.filter((c) => c.method === method && c.path.startsWith(path)) }
}

export const users: Record<string, SessionUser> = {
  superadmin: { id: 1, name: 'Ana Super', email: 'ana@x.test', role: 'superadmin', condo_id: null },
  admin: { id: 2, name: 'Bruno Admin', email: 'bruno@x.test', role: 'admin', condo_id: 1 },
  porter: { id: 3, name: 'Carla Porteira', email: 'carla@x.test', role: 'porter', condo_id: 1 },
}

export const session = (user: SessionUser | null, csrf = 'csrf-123') => ({ user, csrf })

export function createTestQueryClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } })
}

/** Provedores sem rotas, para componentes isolados. */
export function renderWithProviders(ui: ReactElement, route = '/') {
  setCsrfToken('')
  return render(
    <StyledThemeProvider theme={theme}>
      <GlobalStyle />
      <ThemeProvider>
        <QueryClientProvider client={createTestQueryClient()}>
          <ToastProvider>
            <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
          </ToastProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </StyledThemeProvider>,
  )
}

/** Aplicação completa (autenticação + rotas) em uma URL inicial. */
export function renderApp(route: string) {
  return renderWithProviders(
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>,
    route,
  )
}
