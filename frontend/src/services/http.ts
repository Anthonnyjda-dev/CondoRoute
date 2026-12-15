/**
 * Cliente HTTP do CondoRoute.
 *
 * - Mesma origem: o cookie de sessão acompanha as requisições.
 * - O token CSRF é mantido em memória e enviado em `X-CSRF-Token` nas
 *   mutações, como as rotas HTML faziam com o campo oculto do formulário.
 */

/** Disparado quando a API responde 401 fora do login (sessão expirada). */
export const UNAUTHORIZED_EVENT = 'condoroute:unauthorized'

export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

let csrfToken = ''

export function setCsrfToken(token: string): void {
  csrfToken = token
}

export function getCsrfToken(): string {
  return csrfToken
}

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE'

/** Converte o `detail` do FastAPI (texto ou lista de erros) em uma frase. */
export function messageFromDetail(detail: unknown, status: number): string {
  if (typeof detail === 'string' && detail) return detail
  if (Array.isArray(detail) && detail.length > 0) {
    const first = detail[0] as { msg?: unknown }
    if (first && typeof first.msg === 'string') {
      return 'Dados inválidos. Revise os campos e tente novamente.'
    }
  }
  if (status === 401) return 'Faça login para continuar.'
  if (status === 403) return 'Você não tem permissão para esta ação.'
  if (status === 404) return 'Registro não encontrado.'
  if (status >= 500) return 'Erro interno do servidor. Tente novamente.'
  return 'Não foi possível concluir a operação.'
}

export async function request<T>(
  method: Method,
  url: string,
  body?: unknown,
): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/json' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (method !== 'GET' && csrfToken) headers['X-CSRF-Token'] = csrfToken

  let response: Response
  try {
    response = await fetch(url, {
      method,
      headers,
      credentials: 'same-origin',
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError(0, 'Sem conexão com o servidor. Verifique sua rede.')
  }

  let payload: unknown = null
  const text = await response.text()
  if (text) {
    try {
      payload = JSON.parse(text)
    } catch {
      payload = null
    }
  }

  if (!response.ok) {
    if (response.status === 401 && !url.startsWith('/api/login')) {
      window.dispatchEvent(new Event(UNAUTHORIZED_EVENT))
    }
    const detail = (payload as { detail?: unknown } | null)?.detail
    throw new ApiError(response.status, messageFromDetail(detail, response.status))
  }
  return payload as T
}

export const http = {
  get: <T>(url: string) => request<T>('GET', url),
  post: <T>(url: string, body?: unknown) => request<T>('POST', url, body ?? {}),
  put: <T>(url: string, body?: unknown) => request<T>('PUT', url, body ?? {}),
}
