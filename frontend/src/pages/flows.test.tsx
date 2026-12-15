import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { mockApi, renderApp, session, users } from '../test/utils'

// O Leaflet precisa de layout real; o mapa tem testes próprios no navegador.
vi.mock('../components/MapView', () => ({
  MapView: () => <div data-testid="map" />,
}))

afterEach(() => {
  vi.unstubAllGlobals()
})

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
      'GET /api/dashboard': { condos: [], totals: { condos: 0, houses: 0, gates: 0, recent_links: 0 } },
    })
    renderApp('/login')
    await userEvent.type(await screen.findByLabelText('E-mail'), 'bruno@x.test')
    await userEvent.type(screen.getByLabelText('Senha'), 'senha-do-bruno-123')
    await userEvent.click(screen.getByRole('button', { name: /Entrar no painel/ }))
    expect(await screen.findByRole('heading', { name: 'Visão geral', level: 1 })).toBeInTheDocument()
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
    expect(screen.getByText('Porteiro')).toBeInTheDocument()
  })

  it('porteiro que abre /dashboard é redirecionado para a portaria', async () => {
    mockApi({ 'GET /api/session': session(users.porter!), 'GET /api/portaria': portaria })
    renderApp('/dashboard')
    expect(await screen.findByText('Olá, Carla Porteira.')).toBeInTheDocument()
  })

  it('administrador vê os quatro itens de menu', async () => {
    mockApi({
      'GET /api/session': session(users.admin!),
      'GET /api/dashboard': { condos: [], totals: { condos: 0, houses: 0, gates: 0, recent_links: 0 } },
    })
    renderApp('/dashboard')
    const nav = await screen.findByRole('navigation', { name: 'Navegação principal' })
    expect(within(nav).getAllByRole('link').map((a) => a.textContent)).toEqual([
      'Visão geral',
      'Portaria e QR',
      'Condomínios',
      'Usuários e permissões',
    ])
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
})

describe('Portaria e QR', () => {
  const setup = (user = users.admin!) =>
    mockApi({
      'GET /api/session': session(user),
      'GET /api/portaria': portaria,
      'POST /api/links': { id: 9, token: 'tok-novo', qr_url: '/qr/tok-novo.png', public_url: 'http://qr.test/r/tok-novo' },
      'POST /api/links/7/revoke': { ok: true },
      'POST /api/links/8/reactivate': { ok: true },
      'POST /api/links/8/delete': { ok: true },
    })

  it('filtra residências e portarias pelo condomínio escolhido', async () => {
    setup()
    renderApp('/portaria')
    const house = await screen.findByLabelText('2. Residência de destino')
    expect(within(house).getAllByRole('option').map((o) => o.textContent)).toEqual(['Quadra A · Casa 1'])
    await userEvent.selectOptions(screen.getByLabelText('1. Condomínio'), 'Condomínio B')
    expect(within(house).getAllByRole('option').map((o) => o.textContent)).toEqual(['Quadra B · Casa 2'])
    const gate = screen.getByLabelText('3. Portaria de origem')
    expect(within(gate).getAllByRole('option').map((o) => o.textContent)).toEqual([
      'Usar localização atual do entregador',
      'Portaria B',
    ])
  })

  it('gera o QR e mostra download e link público', async () => {
    const api = setup()
    renderApp('/portaria')
    await userEvent.selectOptions(await screen.findByLabelText('3. Portaria de origem'), 'Portaria A')
    await userEvent.click(screen.getByRole('button', { name: /Gerar QR seguro/ }))
    const img = await screen.findByAltText('QR Code do endereço')
    expect(img).toHaveAttribute('src', '/qr/tok-novo.png')
    expect(api.find('POST', '/api/links')[0]?.body).toEqual({ house_id: 1, gate_id: 1 })
    expect(screen.getByRole('link', { name: /Baixar QR/ })).toHaveAttribute('download', 'condoroute-qr.png')
    expect(screen.getByRole('link', { name: /Abrir página do entregador/ })).toHaveAttribute(
      'href',
      'http://qr.test/r/tok-novo',
    )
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

  it('exibe status e data no formato brasileiro', async () => {
    setup()
    renderApp('/portaria')
    expect(await screen.findByText('Ativo')).toBeInTheDocument()
    expect(screen.getByText('Revogado')).toBeInTheDocument()
    expect(screen.getByText('15/12/2026 10:30')).toBeInTheDocument()
    expect(screen.getByText('2 registros · 10 por página')).toBeInTheDocument()
  })

  it('sem residências, orienta o porteiro e desabilita o envio', async () => {
    mockApi({
      'GET /api/session': session(users.porter!),
      'GET /api/portaria': { ...portaria, houses: [], links: [], total: 0 },
    })
    renderApp('/portaria')
    expect(await screen.findByText(/Solicite o cadastro ao administrador/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Gerar QR seguro/ })).toBeDisabled()
  })

  it('mostra erro do servidor ao gerar o link', async () => {
    mockApi({
      'GET /api/session': session(users.admin!),
      'GET /api/portaria': portaria,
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

  it('admin só pode criar porteiros; superadmin também cria administradores', async () => {
    mockApi({ 'GET /api/session': session(users.admin!), 'GET /api/users': list })
    renderApp('/usuarios')
    const role = await screen.findByLabelText('Perfil')
    expect(within(role).getAllByRole('option').map((o) => o.textContent)).toEqual(['Porteiro'])
  })

  it('cria usuário e limpa o formulário', async () => {
    const api = mockApi({
      'GET /api/session': session(users.superadmin!),
      'GET /api/users': list,
      'POST /api/users': users.porter,
    })
    renderApp('/usuarios')
    const role = await screen.findByLabelText('Perfil')
    expect(within(role).getAllByRole('option').map((o) => o.textContent)).toEqual(['Administrador', 'Porteiro'])
    await userEvent.type(screen.getByLabelText('Nome'), 'Novo Nome')
    await userEvent.type(screen.getByLabelText('E-mail'), 'novo@x.test')
    await userEvent.type(screen.getByLabelText(/Senha inicial/), 'senha-bem-longa-1')
    await userEvent.click(screen.getByRole('button', { name: 'Criar usuário' }))
    await waitFor(() => expect(api.find('POST', '/api/users')).toHaveLength(1))
    expect(api.find('POST', '/api/users')[0]?.body).toEqual({
      condo_id: 1,
      name: 'Novo Nome',
      email: 'novo@x.test',
      password: 'senha-bem-longa-1',
      role: 'admin',
    })
    await waitFor(() => expect(screen.getByLabelText('Nome')).toHaveValue(''))
  })

  it('mostra conflito de e-mail ao criar', async () => {
    mockApi({
      'GET /api/session': session(users.admin!),
      'GET /api/users': list,
      'POST /api/users': { status: 409, body: { detail: 'E-mail já cadastrado' } },
    })
    renderApp('/usuarios')
    await userEvent.type(await screen.findByLabelText('Nome'), 'Fulano')
    await userEvent.type(screen.getByLabelText('E-mail'), 'dup@x.test')
    await userEvent.type(screen.getByLabelText(/Senha inicial/), 'senha-bem-longa-1')
    await userEvent.click(screen.getByRole('button', { name: 'Criar usuário' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('E-mail já cadastrado')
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
    expect(screen.getByText('carla@x.test')).toBeInTheDocument()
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
    ],
  }

  it('lista residências e portarias do condomínio', async () => {
    mockApi({ 'GET /api/session': session(users.admin!), 'GET /api/condos/1': detail })
    renderApp('/condominios/1')
    expect(await screen.findByRole('heading', { name: 'Condomínio Zilda', level: 1 })).toBeInTheDocument()
    expect(screen.getByText('Sem coordenadas, —')).toBeInTheDocument()
    expect(screen.getByText('-10.7, -37.4')).toBeInTheDocument()
    expect(screen.getByText('1 item')).toBeInTheDocument()
  })

  it('cadastra residência e mostra a duplicidade informada pelo servidor', async () => {
    const api = mockApi({
      'GET /api/session': session(users.admin!),
      'GET /api/condos/1': detail,
      'POST /api/houses': { status: 409, body: { detail: 'Esta quadra e residência já estão cadastradas' } },
    })
    renderApp('/condominios/1')
    await userEvent.type(await screen.findByLabelText('Quadra'), 'c')
    await userEvent.type(screen.getByLabelText('Casa / lote'), '12')
    await userEvent.type(screen.getByLabelText('Latitude da entrada'), '-10.7012942')
    await userEvent.type(screen.getByLabelText('Longitude da entrada'), '-37.4131006')
    await userEvent.click(screen.getByRole('button', { name: 'Cadastrar residência' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('já estão cadastradas')
    expect(api.find('POST', '/api/houses')[0]?.body).toEqual({
      condo_id: 1,
      block: 'c',
      number: '12',
      lat: '-10.7012942',
      lng: '-37.4131006',
      reference: '',
    })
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

  it('somente o superadmin vê o cadastro de condomínio', async () => {
    const rows = { condos: [{ id: 1, name: 'Condomínio A', houses: 2, gates: 1 }] }
    mockApi({ 'GET /api/session': session(users.admin!), 'GET /api/condos': rows })
    const first = renderApp('/manage')
    await screen.findByText('Condomínio A')
    expect(screen.queryByLabelText('Nome do novo condomínio')).not.toBeInTheDocument()
    first.unmount()

    mockApi({ 'GET /api/session': session(users.superadmin!), 'GET /api/condos': rows })
    renderApp('/manage')
    expect(await screen.findByLabelText('Nome do novo condomínio')).toBeInTheDocument()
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
    const api = mockApi({ 'GET /api/public/tok': { status: 404, body: { detail: 'unavailable' } } })
    renderApp('/r/tok')
    expect(await screen.findByText('Este acesso não está disponível')).toBeInTheDocument()
    expect(api.find('GET', '/api/session')).toHaveLength(1) // sessão consultada, mas nada redireciona
    expect(screen.queryByRole('heading', { name: 'Bem-vindo de volta' })).not.toBeInTheDocument()
  })

  it('falha de rede oferece nova tentativa', async () => {
    let fail = true
    mockApi({
      'GET /api/public/tok': () => (fail ? { status: 500, body: { detail: 'boom' } } : route),
    })
    renderApp('/r/tok')
    await userEvent.click(await screen.findByRole('button', { name: 'Tentar novamente' }))
    fail = false
    await userEvent.click(screen.queryByRole('button', { name: 'Tentar novamente' }) ?? document.body)
    expect(await screen.findByRole('heading', { name: 'Quadra C · Casa 12', level: 1 })).toBeInTheDocument()
  })
})
