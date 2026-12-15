import { ApiError, messageFromDetail, request, setCsrfToken, UNAUTHORIZED_EVENT } from './http'
import { mockApi } from '../test/utils'

afterEach(() => {
  vi.unstubAllGlobals()
  setCsrfToken('')
})

describe('messageFromDetail', () => {
  it('usa o texto do backend quando existe', () => {
    expect(messageFromDetail('Esta quadra já existe', 409)).toBe('Esta quadra já existe')
  })
  it('resume erros de validação do FastAPI em uma frase', () => {
    expect(messageFromDetail([{ msg: 'field required' }], 422)).toMatch(/Dados inválidos/)
  })
  it('cai em mensagens por status quando não há detalhe', () => {
    expect(messageFromDetail(undefined, 403)).toMatch(/permissão/)
    expect(messageFromDetail(undefined, 404)).toMatch(/não encontrado/)
    expect(messageFromDetail(undefined, 500)).toMatch(/Erro interno/)
  })
})

describe('request', () => {
  it('envia o CSRF só nas mutações', async () => {
    const api = mockApi({ 'GET /api/x': { ok: 1 }, 'POST /api/x': { ok: 2 } })
    setCsrfToken('tok-1')
    await request('GET', '/api/x')
    await request('POST', '/api/x', { a: 1 })
    expect(api.calls[0]?.headers['X-CSRF-Token']).toBeUndefined()
    expect(api.calls[1]?.headers['X-CSRF-Token']).toBe('tok-1')
    expect(api.calls[1]?.body).toEqual({ a: 1 })
  })

  it('converte respostas de erro em ApiError com status e mensagem', async () => {
    mockApi({ 'POST /api/x': { status: 409, body: { detail: 'E-mail já cadastrado' } } })
    const error = await request('POST', '/api/x', {}).catch((e: unknown) => e)
    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({ status: 409, message: 'E-mail já cadastrado' })
  })

  it('avisa a aplicação quando a sessão expira (401)', async () => {
    mockApi({ 'GET /api/x': { status: 401, body: { detail: 'Faça login' } } })
    const listener = vi.fn()
    window.addEventListener(UNAUTHORIZED_EVENT, listener)
    await expect(request('GET', '/api/x')).rejects.toMatchObject({ status: 401 })
    window.removeEventListener(UNAUTHORIZED_EVENT, listener)
    expect(listener).toHaveBeenCalledTimes(1)
  })

  it('não trata 401 do login como sessão expirada', async () => {
    mockApi({ 'POST /api/login': { status: 401, body: { detail: 'E-mail ou senha inválidos.' } } })
    const listener = vi.fn()
    window.addEventListener(UNAUTHORIZED_EVENT, listener)
    await expect(request('POST', '/api/login', {})).rejects.toThrow('E-mail ou senha inválidos.')
    window.removeEventListener(UNAUTHORIZED_EVENT, listener)
    expect(listener).not.toHaveBeenCalled()
  })

  it('informa falha de rede de forma legível', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))
    await expect(request('GET', '/api/x')).rejects.toMatchObject({
      status: 0,
      message: expect.stringMatching(/Sem conexão/),
    })
  })
})
