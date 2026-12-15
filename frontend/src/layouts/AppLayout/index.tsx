import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Building2, LayoutDashboard, QrCode, Users } from 'lucide-react'
import { Sidebar, type NavGroup } from '../../components/Sidebar'
import { Topbar } from '../../components/Topbar'
import { useAuth } from '../../contexts/AuthContext'
import { SidebarProvider } from '../../contexts/SidebarContext'
import { useToast } from '../../contexts/ToastContext'
import { Column, Footer, Main, Page, Shell, SkipLink } from './styles'

const adminGroups: NavGroup[] = [
  {
    label: 'Painel',
    items: [{ to: '/dashboard', label: 'Visão geral', icon: LayoutDashboard, match: ['/dashboard'] }],
  },
  {
    label: 'Operação',
    items: [{ to: '/portaria', label: 'Portaria e QR', icon: QrCode, match: ['/portaria'] }],
  },
  {
    label: 'Cadastros',
    items: [{ to: '/manage', label: 'Condomínios', icon: Building2, match: ['/manage', '/condominios'] }],
  },
  {
    label: 'Sistema',
    items: [{ to: '/usuarios', label: 'Usuários e permissões', icon: Users, match: ['/usuarios', '/users'] }],
  },
]

const porterGroups: NavGroup[] = [
  {
    label: 'Operação',
    items: [{ to: '/portaria', label: 'Portaria e QR Code', icon: QrCode, match: ['/portaria'] }],
  },
]

/** Estrutura autenticada: barra lateral recolhível + barra superior + página. */
export function AppLayout() {
  const { user, logout } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  if (!user) return null
  const isPorter = user.role === 'porter'

  const onLogout = async () => {
    try {
      await logout()
    } catch {
      toast.error('Não foi possível encerrar a sessão no servidor.')
    }
    navigate('/login', { replace: true })
  }

  return (
    <SidebarProvider>
      <Shell>
        <SkipLink href="#conteudo">Ir para o conteúdo</SkipLink>
        <Sidebar groups={isPorter ? porterGroups : adminGroups} pathname={pathname} />
        <Column>
          <Topbar
            user={user}
            area={isPorter ? 'Painel da portaria' : 'Painel administrativo'}
            onLogout={onLogout}
          />
          <Main id="conteudo" tabIndex={-1}>
            <Page key={pathname}>
              <Outlet />
            </Page>
          </Main>
          <Footer>
            CondoRoute · Gestão e orientação de acesso · Use somente informações verificadas
          </Footer>
        </Column>
      </Shell>
    </SidebarProvider>
  )
}
