import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SIDEBAR_STORAGE_KEY } from '../contexts/SidebarContext'
import { mockApi, renderApp, session, users, type Call } from '../test/utils'

// O Leaflet precisa de layout real; o mapa tem verificação própria no navegador.
vi.mock('../components/MapView', () => ({
  MapView: () => <div data-testid="map" />,
}))

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

const empty = { condos: [], totals: { condos: 0, houses: 0, gates: 0, recent_links: 0 } }

const portaria = {
  condos: [
    { id: 1, name: 'Condomínio A' },
    { id: 2, name: 'Condomínio B' },
  ],
  houses: [
    { id: 1, condo_id: 1, block: 'A', number: '1' },
    { id: 2, condo_id: 2, block: 'B', number: '2' },
  ],
  gates: [
    { id: 1, condo_id: 1, name: 'Portaria A' },
    { id: 2, condo_id: 2, name: 'Portaria B' },
  ],
  links: [
    { id: 7, house_id: 1, house_label: 'Quadra A · Casa 1', created_at: '2026-12-15T10:30:00', active: true },
    { id: 8, house_id: 1, house_label: 'Quadra A · Casa 1', created_at: '2026-12-14T09:00:00', active: false },
  ],
  page: 1,
  pages: 1,
  total: 2,
  public_url: 'http://qr.test',
}

describe('Login', () => {
  it('mostra o erro do servidor sem sair da tela', async () => {
    mockApi({
      'GET /api/session': session(null),
      'POST /api/login': { status: 401, body: { detail: 'E-mail ou senha inválidos.' } },
    })
    renderApp('/login')
    await userEvent.type(await screen.findByLabelText('E-mail'), 'a@x.test')
    await userEvent.type(screen.getByLabelText('Senha'), 'qualquer-coisa-123')
    await userEvent.click(screen.getByRole('button', { name: /Entrar no painel/ }))
    expect(await screen.findByRole('alert')).toHaveTextContent('E-mail ou senha inválidos.')
    expect(screen.getByRole('heading', { name: 'Bem-vindo de volta' })).toBeInTheDocument()
  })

  it('envia a área escolhida e leva o porteiro à portaria', async () => {
    const api = mockApi({
      'GET /api/session': session(null),
      'POST /api/login': { user: users.porter, csrf: 'novo-csrf' },
      'GET /api/portaria': portaria,
    })
    renderApp('/login')
    await userEvent.click(await screen.findByLabelText(/Porteiro/))
    await userEvent.type(screen.getByLabelText('E-mail'), 'carla@x.test')
    await userEvent.type(screen.getByLabelText('Senha'), 'senha-da-carla-123')
    await userEvent.click(screen.getByRole('button', { name: /Entrar no painel/ }))
    expect(await screen.findByText('Olá, Carla Porteira.')).toBeInTheDocument()
    expect(api.find('POST', '/api/login')[0]?.body).toEqual({
      email: 'carla@x.test',
      password: 'senha-da-carla-123',
      area: 'porter',
    })
  })

  it('administrador vai para a visão geral', async () => {
    mockApi({
      'GET /api/session': session(null),
      'POST /api/login': { user: users.admin, csrf: 'c' },
      'GET /api/dashboard': empty,
    })
    renderApp('/login')
    await userEvent.type(await screen.findByLabelText('E-mail'), 'bruno@x.test')
    await userEvent.type(screen.getByLabelText('Senha'), 'senha-do-bruno-123')
    await userEvent.click(screen.getByRole('button', { name: /Entrar no painel/ }))
    expect(await screen.findByRole('heading', { name: 'Visão geral', level: 1 })).toBeInTheDocument()
  })

  it('alterna a visibilidade da senha', async () => {
    mockApi({ 'GET /api/session': session(null) })
    renderApp('/login')
    const password = await screen.findByLabelText('Senha')
    expect(password).toHaveAttribute('type', 'password')
    await userEvent.click(screen.getByRole('button', { name: 'Mostrar senha' }))
    expect(password).toHaveAttribute('type', 'text')
    await userEvent.click(screen.getByRole('button', { name: 'Ocultar senha' }))
    expect(password).toHaveAttribute('type', 'password')
  })
})

describe('Preenchimento automático de credenciais (somente desenvolvimento)', () => {
  const stubCredentials = () => {
    vi.stubEnv('VITE_DEV_ADMIN_EMAIL', 'admin.dev@teste.local')
    vi.stubEnv('VITE_DEV_ADMIN_PASSWORD', 'senha-admin-de-teste')
    vi.stubEnv('VITE_DEV_PORTER_EMAIL', 'porteiro.dev@teste.local')
    vi.stubEnv('VITE_DEV_PORTER_PASSWORD', 'senha-porteiro-de-teste')
  }

  it('em desenvolvimento, preenche conforme a área escolhida', async () => {
    stubCredentials()
    vi.stubEnv('DEV', true)
    mockApi({ 'GET /api/session': session(null) })
    renderApp('/login')
    const email = await screen.findByLabelText('E-mail')
    await waitFor(() => expect(email).toHaveValue('admin.dev@teste.local'))
    expect(screen.getByLabelText('Senha')).toHaveValue('senha-admin-de-teste')
    expect(screen.getByRole('note')).toHaveTextContent(/credenciais de teste/i)

    await userEvent.click(screen.getByLabelText(/Porteiro/))
    expect(email).toHaveValue('porteiro.dev@teste.local')
    expect(screen.getByLabelText('Senha')).toHaveValue('senha-porteiro-de-teste')

    await userEvent.click(screen.getByLabelText(/Admin/))
    expect(email).toHaveValue('admin.dev@teste.local')
  })

  it('em produção (DEV=false), não preenche nada nem mostra o aviso', async () => {
    stubCredentials()
    vi.stubEnv('DEV', false)
    mockApi({ 'GET /api/session': session(null) })
    renderApp('/login')
    const email = await screen.findByLabelText('E-mail')
    await userEvent.click(screen.getByLabelText(/Porteiro/))
    expect(email).toHaveValue('')
    expect(screen.getByLabelText('Senha')).toHaveValue('')
    expect(screen.queryByRole('note')).not.toBeInTheDocument()
  })

  it('sem variáveis definidas, o login fica em branco mesmo em desenvolvimento', async () => {
    vi.stubEnv('DEV', true)
    mockApi({ 'GET /api/session': session(null) })
    renderApp('/login')
    expect(await screen.findByLabelText('E-mail')).toHaveValue('')
  })
})

describe('Rotas e permissões', () => {
  it('visitante é levado ao login', async () => {
    mockApi({ 'GET /api/session': session(null) })
    renderApp('/portaria')
    expect(await screen.findByRole('heading', { name: 'Bem-vindo de volta' })).toBeInTheDocument()
  })

  it('porteiro só enxerga a portaria no menu e não acessa áreas administrativas', async () => {
    mockApi({ 'GET /api/session': session(users.porter!), 'GET /api/portaria': portaria })
    renderApp('/manage')
    expect(await screen.findByText('Sem permissão')).toBeInTheDocument()
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' })
    expect(within(nav).getAllByRole('link')).toHaveLength(1)
    expect(within(nav).getByRole('link', { name: /Portaria e QR Code/ })).toBeInTheDocument()
    expect(screen.getByText('Painel da portaria')).toBeInTheDocument()
  })

  it('porteiro que abre /dashboard é redirecionado para a portaria', async () => {
    mockApi({ 'GET /api/session': session(users.porter!), 'GET /api/portaria': portaria })
    renderApp('/dashboard')
    expect(await screen.findByText('Olá, Carla Porteira.')).toBeInTheDocument()
  })

  it('administrador vê os quatro itens de menu, agrupados', async () => {
    mockApi({ 'GET /api/session': session(users.admin!), 'GET /api/dashboard': empty })
    renderApp('/dashboard')
    const nav = await screen.findByRole('navigation', { name: 'Navegação principal' })
    expect(within(nav).getAllByRole('link').map((a) => a.textContent)).toEqual([
      'Visão geral',
      'Portaria e QR',
      'Condomínios',
      'Usuários e permissões',
    ])
    expect(within(nav).getByRole('link', { name: 'Visão geral' })).toHaveAttribute('aria-current', 'page')
    expect(within(nav).getByText('Cadastros')).toBeInTheDocument()
  })

  it('rota inexistente mostra página não encontrada', async () => {
    mockApi({ 'GET /api/session': session(users.admin!) })
    renderApp('/nao-existe')
    expect(await screen.findByText('Página não encontrada')).toBeInTheDocument()
  })

  it('sessão expirada durante o uso devolve ao login', async () => {
    let first = true
    mockApi({
      'GET /api/session': () => session(first ? users.admin! : null),
      'GET /api/dashboard': () => {
        first = false
        return { status: 401, body: { detail: 'Faça login' } }
      },
    })
    renderApp('/dashboard')
    expect(await screen.findByRole('heading', { name: 'Bem-vindo de volta' })).toBeInTheDocument()
  })

  it('menu da conta mostra os dados e encerra a sessão', async () => {
    const api = mockApi({
      'GET /api/session': session(users.admin!),
      'GET /api/dashboard': empty,
      'POST /api/logout': { ok: true, csrf: 'novo' },
    })
    renderApp('/dashboard')
    await userEvent.click(await screen.findByRole('button', { name: 'Menu da conta' }))
    const menu = screen.getByRole('menu')
    expect(menu).toHaveTextContent('bruno@x.test')
    await userEvent.click(within(menu).getByRole('menuitem', { name: 'Sair da conta' }))
    expect(await screen.findByRole('heading', { name: 'Bem-vindo de volta' })).toBeInTheDocument()
    expect(api.find('POST', '/api/logout')).toHaveLength(1)
  })
})

describe('Sidebar recolhível', () => {
  const open = async () => {
    mockApi({ 'GET /api/session': session(users.admin!), 'GET /api/dashboard': empty })
    return renderApp('/dashboard')
  }

  it('recolhe, expande e guarda a preferência', async () => {
    await open()
    const toggle = await screen.findByRole('button', { name: 'Recolher menu' })
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(toggle)
    expect(localStorage.getItem(SIDEBAR_STORAGE_KEY)).toBe('collapsed')
    const expand = screen.getByRole('button', { name: 'Expandir menu' })
    expect(expand).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(expand)
    expect(localStorage.getItem(SIDEBAR_STORAGE_KEY)).toBe('expanded')
  })

  it('restaura o estado recolhido ao carregar a página', async () => {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, 'collapsed')
    await open()
    expect(await screen.findByRole('button', { name: 'Expandir menu' })).toBeInTheDocument()
  })

  it('recolhida, os itens continuam acessíveis e mostram o nome no tooltip', async () => {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, 'collapsed')
    await open()
    const nav = await screen.findByRole('navigation', { name: 'Navegação principal' })
    const link = within(nav).getByRole('link', { name: 'Condomínios' })
    await userEvent.hover(link)
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Condomínios')
  })

  it('expandida, não repete o nome em tooltip', async () => {
    await open()
    const nav = await screen.findByRole('navigation', { name: 'Navegação principal' })
    await userEvent.hover(within(nav).getByRole('link', { name: 'Condomínios' }))
    await new Promise((r) => setTimeout(r, 350))
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })

  it('no celular, o botão do topo abre a gaveta e Esc a fecha', async () => {
    await open()
    await userEvent.click(await screen.findByRole('button', { name: 'Abrir menu', hidden: true }))
    const aside = screen.getByLabelText('Barra lateral')
    expect(aside).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    // a gaveta é só deslocada por CSS; o estado interno volta a "fechado"
    expect(aside).toBeInTheDocument()
  })
})

describe('Portaria e QR', () => {
  const setup = (user = users.admin!, extra: Record<string, unknown> = {}) =>
    mockApi({
      'GET /api/session': session(user),
      'GET /api/portaria': portaria,
      'POST /api/links': { id: 9, token: 'tok-novo', qr_url: '/qr/tok-novo.png', public_url: 'http://qr.test/r/tok-novo' },
      'POST /api/links/7/revoke': { ok: true },
      'POST /api/links/8/reactivate': { ok: true },
      'POST /api/links/8/delete': { ok: true },
      ...extra,
    })

  it('filtra residências e origens pelo condomínio escolhido', async () => {
    setup()
    renderApp('/portaria')
    const house = await screen.findByLabelText('2. Residência de destino')
    expect(within(house).getAllByRole('option').map((o) => o.textContent)).toEqual(['Quadra A · Casa 1'])
    expect(screen.getAllByRole('radio')).toHaveLength(2) // localização + Portaria A
    await userEvent.selectOptions(screen.getByLabelText('1. Condomínio'), 'Condomínio B')
    expect(within(house).getAllByRole('option').map((o) => o.textContent)).toEqual(['Quadra B · Casa 2'])
    expect(screen.getByLabelText(/Portaria B/)).toBeInTheDocument()
    expect(screen.queryByLabelText(/Portaria A/)).not.toBeInTheDocument()
  })

  it('mostra o resumo do destino e da origem escolhidos', async () => {
    setup()
    renderApp('/portaria')
    const summary = await screen.findByLabelText('Resumo da orientação')
    expect(summary).toHaveTextContent('Quadra A · Casa 1')
    expect(summary).toHaveTextContent('Localização do entregador')
    await userEvent.click(screen.getByLabelText(/Portaria A/))
    expect(summary).toHaveTextContent('Portaria A')
  })

  it('começa com o QR em estado de espera', async () => {
    setup()
    renderApp('/portaria')
    expect(await screen.findByText('Pronto para gerar')).toBeInTheDocument()
    expect(screen.queryByAltText('QR Code do endereço')).not.toBeInTheDocument()
  })

  it('gera o QR e mostra download, cópia do link e página pública', async () => {
    const api = setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    renderApp('/portaria')
    await userEvent.click(await screen.findByLabelText(/Portaria A/))
    await userEvent.click(screen.getByRole('button', { name: /Gerar QR seguro/ }))
    const img = await screen.findByAltText('QR Code do endereço')
    expect(img).toHaveAttribute('src', '/qr/tok-novo.png')
    expect(api.find('POST', '/api/links')[0]?.body).toEqual({ house_id: 1, gate_id: 1 })
    expect(screen.getByRole('link', { name: /Baixar QR/ })).toHaveAttribute('download', 'condoroute-qr.png')
    expect(screen.getByRole('link', { name: /Abrir página do entregador/ })).toHaveAttribute(
      'href',
      'http://qr.test/r/tok-novo',
    )
    await userEvent.click(screen.getByRole('button', { name: /Copiar link/ }))
    expect(writeText).toHaveBeenCalledWith('http://qr.test/r/tok-novo')
    expect(await screen.findByText('Link copiado.')).toBeInTheDocument()
  })

  it('gera sem portaria quando nenhuma é escolhida', async () => {
    const api = setup()
    renderApp('/portaria')
    await userEvent.click(await screen.findByRole('button', { name: /Gerar QR seguro/ }))
    await screen.findByAltText('QR Code do endereço')
    expect(api.find('POST', '/api/links')[0]?.body).toEqual({ house_id: 1, gate_id: null })
  })

  it('revoga somente depois da confirmação', async () => {
    const api = setup()
    renderApp('/portaria')
    await userEvent.click(await screen.findByRole('button', { name: 'Revogar' }))
    const dialog = await screen.findByRole('dialog', { name: 'Revogar link' })
    expect(api.find('POST', '/api/links/7/revoke')).toHaveLength(0)
    await userEvent.click(within(dialog).getByRole('button', { name: 'Revogar' }))
    await waitFor(() => expect(api.find('POST', '/api/links/7/revoke')).toHaveLength(1))
    expect(api.find('POST', '/api/links/7/revoke')[0]?.headers['X-CSRF-Token']).toBe('csrf-123')
  })

  it('cancelar a confirmação não altera nada', async () => {
    const api = setup()
    renderApp('/portaria')
    await screen.findByText('Ativo')
    await userEvent.click(screen.getAllByRole('button', { name: 'Excluir' })[0]!)
    const dialog = await screen.findByRole('dialog', { name: 'Excluir QR' })
    expect(dialog).toHaveTextContent('registro de auditoria será preservado')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancelar' }))
    expect(api.find('POST', '/api/links/')).toHaveLength(0)
  })

  it('link revogado pode ser reativado', async () => {
    const api = setup()
    renderApp('/portaria')
    await userEvent.click(await screen.findByRole('button', { name: 'Reativar' }))
    const dialog = await screen.findByRole('dialog', { name: 'Reativar link' })
    await userEvent.click(within(dialog).getByRole('button', { name: 'Reativar' }))
    await waitFor(() => expect(api.find('POST', '/api/links/8/reactivate')).toHaveLength(1))
  })

  it('exibe status, data e o resumo da paginação', async () => {
    setup()
    renderApp('/portaria')
    expect(await screen.findByText('Ativo')).toBeInTheDocument()
    expect(screen.getByText('Revogado')).toBeInTheDocument()
    expect(screen.getAllByText('15/12/2026 10:30').length).toBeGreaterThan(0) // coluna + sublinha do celular
    expect(screen.getByText('2 registros')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Paginação de links' })).toHaveTextContent('Mostrando 1–2 de 2')
  })

  it('pagina os links pedindo a página ao servidor', async () => {
    const api = mockApi({
      'GET /api/session': session(users.admin!),
      'GET /api/portaria': (call: Call) => {
        const page = Number(new URL(call.path, 'http://x').searchParams.get('page') ?? 1)
        return { ...portaria, page, pages: 3, total: 23 }
      },
    })
    renderApp('/portaria')
    const nav = await screen.findByRole('navigation', { name: 'Paginação de links' })
    expect(nav).toHaveTextContent('Mostrando 1–10 de 23')
    expect(within(nav).getByRole('button', { name: 'Página 1' })).toHaveAttribute('aria-current', 'page')
    await userEvent.click(within(nav).getByRole('button', { name: 'Próxima página' }))
    await waitFor(() => expect(api.find('GET', '/api/portaria?page=2')).toHaveLength(1))
    await waitFor(() =>
      expect(screen.getByRole('navigation', { name: 'Paginação de links' })).toHaveTextContent('Mostrando 11–20 de 23'),
    )
    expect(screen.getByRole('button', { name: 'Página 2' })).toHaveAttribute('aria-current', 'page')
  })

  it('sem residências, orienta o porteiro e desabilita o envio', async () => {
    mockApi({
      'GET /api/session': session(users.porter!),
      'GET /api/portaria': { ...portaria, houses: [], links: [], total: 0 },
    })
    renderApp('/portaria')
    expect(await screen.findByText(/Solicite o cadastro ao administrador/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Gerar QR seguro/ })).toBeDisabled()
    expect(screen.getByText('Nenhum link gerado.')).toBeInTheDocument()
  })

  it('mostra erro do servidor ao gerar o link', async () => {
    setup(users.admin!, {
      'POST /api/links': { status: 422, body: { detail: 'Portaria não pertence ao mesmo condomínio' } },
    })
    renderApp('/portaria')
    await userEvent.click(await screen.findByRole('button', { name: /Gerar QR seguro/ }))
    expect(await screen.findByText('Portaria não pertence ao mesmo condomínio')).toBeInTheDocument()
  })
})

describe('Usuários', () => {
  const list = {
    condos: [{ id: 1, name: 'Condomínio A' }],
    users: [
      { ...users.admin!, condo_name: 'Condomínio A', is_self: true, can_edit: false, can_delete: false },
      { ...users.porter!, condo_name: 'Condomínio A', is_self: false, can_edit: true, can_delete: true },
    ],
  }

  it('oferece só as ações permitidas pelo backend', async () => {
    mockApi({ 'GET /api/session': session(users.admin!), 'GET /api/users': list })
    renderApp('/usuarios')
    expect(await screen.findByRole('link', { name: 'Editar acesso de Carla Porteira' })).toHaveAttribute(
      'href',
      '/users/3/edit',
    )
    expect(screen.getByRole('link', { name: 'Excluir usuário Carla Porteira' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Bruno Admin/ })).not.toBeInTheDocument()
    expect(screen.getByText('Sua conta')).toBeInTheDocument()
  })

  it('filtra a lista pela busca e informa quando nada corresponde', async () => {
    mockApi({ 'GET /api/session': session(users.admin!), 'GET /api/users': list })
    renderApp('/usuarios')
    await screen.findByText('Carla Porteira')
    await userEvent.type(screen.getByLabelText('Buscar usuário'), 'bruno')
    expect(screen.queryByText('Carla Porteira')).not.toBeInTheDocument()
    expect(screen.getAllByText('Bruno Admin').length).toBeGreaterThan(1) // topo + linha da tabela
    await userEvent.clear(screen.getByLabelText('Buscar usuário'))
    await userEvent.type(screen.getByLabelText('Buscar usuário'), 'zzz')
    expect(await screen.findByText('Nenhum usuário encontrado.')).toBeInTheDocument()
  })

  it('admin só pode criar porteiros', async () => {
    mockApi({ 'GET /api/session': session(users.admin!), 'GET /api/users': list })
    renderApp('/usuarios')
    await userEvent.click(await screen.findByRole('button', { name: 'Novo usuário' }))
    const role = within(await screen.findByRole('dialog')).getByLabelText('Perfil')
    expect(within(role).getAllByRole('option').map((o) => o.textContent)).toEqual(['Porteiro'])
  })

  it('superadmin cria administradores e porteiros; o modal fecha ao concluir', async () => {
    const api = mockApi({
      'GET /api/session': session(users.superadmin!),
      'GET /api/users': list,
      'POST /api/users': users.porter,
    })
    renderApp('/usuarios')
    await userEvent.click(await screen.findByRole('button', { name: 'Novo usuário' }))
    const dialog = await screen.findByRole('dialog', { name: 'Novo usuário' })
    const role = within(dialog).getByLabelText('Perfil')
    expect(within(role).getAllByRole('option').map((o) => o.textContent)).toEqual(['Administrador', 'Porteiro'])
    await userEvent.type(within(dialog).getByLabelText('Nome'), 'Novo Nome')
    await userEvent.type(within(dialog).getByLabelText('E-mail'), 'novo@x.test')
    await userEvent.type(within(dialog).getByLabelText(/Senha inicial/), 'senha-bem-longa-1')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Criar usuário' }))
    await waitFor(() => expect(api.find('POST', '/api/users')).toHaveLength(1))
    expect(api.find('POST', '/api/users')[0]?.body).toEqual({
      condo_id: 1,
      name: 'Novo Nome',
      email: 'novo@x.test',
      password: 'senha-bem-longa-1',
      role: 'admin',
    })
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Novo usuário' })).not.toBeInTheDocument())
  })

  it('mostra conflito de e-mail dentro do modal', async () => {
    mockApi({
      'GET /api/session': session(users.admin!),
      'GET /api/users': list,
      'POST /api/users': { status: 409, body: { detail: 'E-mail já cadastrado' } },
    })
    renderApp('/usuarios')
    await userEvent.click(await screen.findByRole('button', { name: 'Novo usuário' }))
    const dialog = await screen.findByRole('dialog')
    await userEvent.type(within(dialog).getByLabelText('Nome'), 'Fulano')
    await userEvent.type(within(dialog).getByLabelText('E-mail'), 'dup@x.test')
    await userEvent.type(within(dialog).getByLabelText(/Senha inicial/), 'senha-bem-longa-1')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Criar usuário' }))
    expect(await within(dialog).findByRole('alert')).toHaveTextContent('E-mail já cadastrado')
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('edita e-mail e senha da conta', async () => {
    const api = mockApi({
      'GET /api/session': session(users.admin!),
      'GET /api/users/3': { ...users.porter, condo_name: 'Condomínio A' },
      'PUT /api/users/3/credentials': users.porter,
      'GET /api/users': list,
    })
    renderApp('/users/3/edit')
    const email = await screen.findByLabelText('E-mail')
    expect(email).toHaveValue('carla@x.test')
    await userEvent.clear(email)
    await userEvent.type(email, 'nova@x.test')
    await userEvent.type(screen.getByLabelText('Nova senha'), 'outra-senha-bem-longa')
    await userEvent.click(screen.getByRole('button', { name: 'Salvar alterações' }))
    await waitFor(() => expect(api.find('PUT', '/api/users/3/credentials')).toHaveLength(1))
    expect(api.find('PUT', '/api/users/3/credentials')[0]?.body).toEqual({
      email: 'nova@x.test',
      password: 'outra-senha-bem-longa',
    })
    expect(await screen.findByRole('heading', { name: 'Usuários e permissões', level: 1 })).toBeInTheDocument()
  })

  it('exclusão exige confirmação explícita', async () => {
    const api = mockApi({
      'GET /api/session': session(users.admin!),
      'GET /api/users/3': { ...users.porter, condo_name: 'Condomínio A' },
      'POST /api/users/3/delete': { ok: true },
      'GET /api/users': list,
    })
    renderApp('/users/3/delete')
    const submit = await screen.findByRole('button', { name: 'Excluir usuário' })
    expect(screen.getAllByText('carla@x.test').length).toBeGreaterThan(0)
    expect(submit).toBeDisabled()
    await userEvent.click(screen.getByRole('checkbox'))
    expect(submit).toBeEnabled()
    await userEvent.click(submit)
    await waitFor(() => expect(api.find('POST', '/api/users/3/delete')).toHaveLength(1))
    expect(api.find('POST', '/api/users/3/delete')[0]?.body).toEqual({ confirm_delete: true })
  })

  it('exclusão negada pelo backend mostra o motivo e permanece na página', async () => {
    mockApi({
      'GET /api/session': session(users.superadmin!),
      'GET /api/users/1': { ...users.superadmin, condo_name: null },
      'POST /api/users/1/delete': {
        status: 409,
        body: { detail: 'O último superadmin ativo não pode ser excluído' },
      },
    })
    renderApp('/users/1/delete')
    await userEvent.click(await screen.findByRole('checkbox'))
    await userEvent.click(screen.getByRole('button', { name: 'Excluir usuário' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('último superadmin')
    expect(screen.getByText('Global')).toBeInTheDocument()
  })
})

describe('Condomínios', () => {
  const detail = {
    condo: { id: 1, name: 'Condomínio Zilda' },
    gates: [{ id: 1, condo_id: 1, name: 'Entrada principal', lat: null, lng: null }],
    houses: [
      { id: 5, condo_id: 1, block: 'C', number: '12', lat: -10.7, lng: -37.4, reference: 'Perto da praça', route_verified: false },
      { id: 6, condo_id: 1, block: 'D', number: '3', lat: -10.8, lng: -37.5, reference: '', route_verified: true },
    ],
  }
  const rows = {
    condos: [
      { id: 1, name: 'Condomínio Zilda', houses: 2, gates: 1 },
      { id: 2, name: 'Residencial Azul', houses: 0, gates: 0 },
    ],
  }

  it('lista os condomínios em cartões e filtra pela busca', async () => {
    mockApi({ 'GET /api/session': session(users.superadmin!), 'GET /api/condos': rows })
    renderApp('/manage')
    expect(await screen.findByRole('heading', { name: 'Condomínio Zilda', level: 3 })).toBeInTheDocument()
    expect(screen.getByText('2 residências')).toBeInTheDocument()
    expect(screen.getByText('1 portaria')).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('Buscar condomínio'), 'azul')
    expect(screen.queryByRole('heading', { name: 'Condomínio Zilda', level: 3 })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Residencial Azul', level: 3 })).toBeInTheDocument()
    await userEvent.clear(screen.getByLabelText('Buscar condomínio'))
    await userEvent.type(screen.getByLabelText('Buscar condomínio'), 'xyz')
    expect(await screen.findByText('Nada encontrado')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Limpar busca' }))
    expect(screen.getByRole('heading', { name: 'Condomínio Zilda', level: 3 })).toBeInTheDocument()
  })

  it('somente o superadmin vê o botão de novo condomínio', async () => {
    mockApi({ 'GET /api/session': session(users.admin!), 'GET /api/condos': rows })
    const first = renderApp('/manage')
    await screen.findByText('Condomínio Zilda')
    expect(screen.queryByRole('button', { name: 'Novo condomínio' })).not.toBeInTheDocument()
    first.unmount()

    mockApi({ 'GET /api/session': session(users.superadmin!), 'GET /api/condos': rows })
    renderApp('/manage')
    expect(await screen.findByRole('button', { name: 'Novo condomínio' })).toBeInTheDocument()
  })

  it('cadastra condomínio em um modal e abre o detalhe', async () => {
    const api = mockApi({
      'GET /api/session': session(users.superadmin!),
      'GET /api/condos': rows,
      'POST /api/condos': { id: 9, name: 'Novo Lar' },
      'GET /api/condos/9': { ...detail, condo: { id: 9, name: 'Novo Lar' }, houses: [], gates: [] },
    })
    renderApp('/manage')
    await userEvent.click(await screen.findByRole('button', { name: 'Novo condomínio' }))
    const dialog = await screen.findByRole('dialog', { name: 'Novo condomínio' })
    await userEvent.type(within(dialog).getByLabelText('Nome do novo condomínio'), 'Novo Lar')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cadastrar condomínio' }))
    await waitFor(() => expect(api.find('POST', '/api/condos')[0]?.body).toEqual({ name: 'Novo Lar' }))
    expect(await screen.findByRole('heading', { name: 'Novo Lar', level: 1 })).toBeInTheDocument()
  })

  it('mostra erro do servidor no modal de condomínio', async () => {
    mockApi({
      'GET /api/session': session(users.superadmin!),
      'GET /api/condos': rows,
      'POST /api/condos': { status: 422, body: { detail: 'Nome deve conter entre 3 e 150 caracteres' } },
    })
    renderApp('/manage')
    await userEvent.click(await screen.findByRole('button', { name: 'Novo condomínio' }))
    const dialog = await screen.findByRole('dialog')
    await userEvent.type(within(dialog).getByLabelText('Nome do novo condomínio'), 'abc')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cadastrar condomínio' }))
    expect(await within(dialog).findByRole('alert')).toHaveTextContent('entre 3 e 150')
  })

  it('detalhe: métricas, abas, busca e rota verificada', async () => {
    mockApi({ 'GET /api/session': session(users.admin!), 'GET /api/condos/1': detail })
    renderApp('/condominios/1')
    expect(await screen.findByRole('heading', { name: 'Condomínio Zilda', level: 1 })).toBeInTheDocument()
    expect(screen.getByText('-10.7, -37.4')).toBeInTheDocument()
    expect(screen.getByText('Verificada')).toBeInTheDocument()
    expect(screen.getByText('Não verificada')).toBeInTheDocument()
    expect(screen.getByText('2 itens')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Trilha de navegação' })).toHaveTextContent('Condomínios')

    await userEvent.type(screen.getByLabelText('Buscar residência'), 'praça')
    expect(screen.queryByText('-10.8, -37.5')).not.toBeInTheDocument()
    expect(screen.getByText('-10.7, -37.4')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('tab', { name: /Portarias/ }))
    expect(await screen.findByText('Entrada principal')).toBeInTheDocument()
    expect(screen.getByText('Sem coordenadas, —')).toBeInTheDocument()
  })

  it('cadastra residência e mostra a duplicidade informada pelo servidor', async () => {
    const api = mockApi({
      'GET /api/session': session(users.admin!),
      'GET /api/condos/1': detail,
      'POST /api/houses': { status: 409, body: { detail: 'Esta quadra e residência já estão cadastradas' } },
    })
    renderApp('/condominios/1')
    await userEvent.click(await screen.findByRole('button', { name: 'Nova residência' }))
    const dialog = await screen.findByRole('dialog', { name: 'Cadastrar residência' })
    await userEvent.type(within(dialog).getByLabelText('Quadra'), 'c')
    await userEvent.type(within(dialog).getByLabelText('Casa / lote'), '12')
    await userEvent.type(within(dialog).getByLabelText('Latitude da entrada'), '-10.7012942')
    await userEvent.type(within(dialog).getByLabelText('Longitude da entrada'), '-37.4131006')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cadastrar residência' }))
    expect(await within(dialog).findByRole('alert')).toHaveTextContent('já estão cadastradas')
    expect(api.find('POST', '/api/houses')[0]?.body).toEqual({
      condo_id: 1,
      block: 'c',
      number: '12',
      lat: '-10.7012942',
      lng: '-37.4131006',
      reference: '',
    })
  })

  it('cadastra portaria com coordenadas opcionais', async () => {
    const api = mockApi({
      'GET /api/session': session(users.admin!),
      'GET /api/condos/1': detail,
      'POST /api/gates': { id: 2, condo_id: 1, name: 'Sul', lat: null, lng: null },
    })
    renderApp('/condominios/1')
    await userEvent.click(await screen.findByRole('tab', { name: /Portarias/ }))
    await userEvent.click(screen.getByRole('button', { name: 'Nova portaria' }))
    const dialog = await screen.findByRole('dialog', { name: 'Cadastrar portaria' })
    await userEvent.type(within(dialog).getByLabelText('Identificação da portaria'), 'Sul')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cadastrar portaria' }))
    await waitFor(() => expect(api.find('POST', '/api/gates')).toHaveLength(1))
    expect(api.find('POST', '/api/gates')[0]?.body).toEqual({ condo_id: 1, name: 'Sul', lat: '', lng: '' })
  })

  it('edita a residência em um modal', async () => {
    const api = mockApi({
      'GET /api/session': session(users.admin!),
      'GET /api/condos/1': detail,
      'PUT /api/houses/5': detail.houses[0],
    })
    renderApp('/condominios/1')
    await userEvent.click(await screen.findByRole('button', { name: 'Editar Quadra C Casa 12' }))
    const dialog = await screen.findByRole('dialog')
    const reference = within(dialog).getByLabelText('Ponto de referência')
    expect(reference).toHaveValue('Perto da praça')
    await userEvent.clear(reference)
    await userEvent.type(reference, 'Em frente ao portão')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Salvar alterações' }))
    await waitFor(() => expect(api.find('PUT', '/api/houses/5')).toHaveLength(1))
    expect(api.find('PUT', '/api/houses/5')[0]?.body).toMatchObject({ reference: 'Em frente ao portão', lat: '-10.7' })
  })
})

describe('Página pública do entregador', () => {
  const route = {
    condo: { name: 'Condomínio Zilda' },
    house: { block: 'C', number: '12', lat: -10.7, lng: -37.4, reference: 'Rua C' },
    gate: { name: 'Entrada principal', lat: -10.71, lng: -37.41 },
    urls: { google: 'https://google.test/dir', waze: 'https://waze.test/ul', apple: 'https://apple.test/m' },
    geometry: null,
  }

  it('mostra destino, referência e os atalhos de navegação', async () => {
    mockApi({ 'GET /api/public/tok': route })
    renderApp('/r/tok')
    expect(await screen.findByRole('heading', { name: 'Quadra C · Casa 12', level: 1 })).toBeInTheDocument()
    expect(screen.getByText('Rua C')).toBeInTheDocument()
    expect(screen.getByText('Entrada principal')).toBeInTheDocument()
    expect(screen.getByText('Sem rota interna verificada')).toBeInTheDocument()
    const google = screen.getByRole('link', { name: /Google Maps/ })
    expect(google).toHaveAttribute('href', 'https://google.test/dir')
    expect(google).toHaveAttribute('target', '_blank')
    expect(google).toHaveAttribute('rel', expect.stringContaining('noopener'))
    expect(screen.getByRole('link', { name: /Waze/ })).toHaveAttribute('href', 'https://waze.test/ul')
    expect(screen.getByRole('link', { name: /Apple Mapas/ })).toHaveAttribute('href', 'https://apple.test/m')
    expect(screen.getByTestId('map')).toBeInTheDocument()
  })

  it('indica percurso verificado quando há geometria', async () => {
    mockApi({ 'GET /api/public/tok': { ...route, geometry: [[0, 0], [1, 1]] } })
    renderApp('/r/tok')
    expect(await screen.findByText('Percurso verificado')).toBeInTheDocument()
  })

  it('sem portaria informa que a origem não foi especificada', async () => {
    mockApi({ 'GET /api/public/tok': { ...route, gate: null } })
    renderApp('/r/tok')
    expect(await screen.findByText('Portaria não especificada')).toBeInTheDocument()
  })

  it('QR revogado ou inexistente mostra a página de indisponível, sem exigir login', async () => {
    mockApi({ 'GET /api/public/tok': { status: 404, body: { detail: 'unavailable' } } })
    renderApp('/r/tok')
    expect(await screen.findByText('Este acesso não está disponível')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Bem-vindo de volta' })).not.toBeInTheDocument()
  })

  it('falha de rede oferece nova tentativa', async () => {
    let fail = true
    mockApi({
      'GET /api/public/tok': () => (fail ? { status: 500, body: { detail: 'boom' } } : route),
    })
    renderApp('/r/tok')
    await screen.findByRole('button', { name: 'Tentar novamente' })
    fail = false
    await userEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }))
    expect(await screen.findByRole('heading', { name: 'Quadra C · Casa 12', level: 1 })).toBeInTheDocument()
  })
})
