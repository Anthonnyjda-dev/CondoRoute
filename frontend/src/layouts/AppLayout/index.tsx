import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Building2, LayoutDashboard, LogOut, Menu, QrCode, Users, X } from 'lucide-react'
import { Brand } from '../../components/Brand'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../../contexts/ToastContext'
import type { Role } from '../../types/api'
import {
  Account,
  Caption,
  Content,
  Footer,
  Main,
  MenuButton,
  Nav,
  Shell,
  Sidebar,
  SidebarBody,
  SidebarTop,
  SkipLink,
} from './styles'

const roleLabel: Record<Role, string> = {
  superadmin: 'Superadmin',
  admin: 'Administrador',
  porter: 'Porteiro',
}

interface NavItem {
  to: string
  label: string
  icon: typeof QrCode
  /** Prefixos de rota que mantêm o item destacado. */
  match: string[]
}

const adminItems: NavItem[] = [
  { to: '/dashboard', label: 'Visão geral', icon: LayoutDashboard, match: ['/dashboard'] },
  { to: '/portaria', label: 'Portaria e QR', icon: QrCode, match: ['/portaria'] },
  { to: '/manage', label: 'Condomínios', icon: Building2, match: ['/manage', '/condominios'] },
  { to: '/usuarios', label: 'Usuários e permissões', icon: Users, match: ['/usuarios', '/users'] },
]
const porterItems: NavItem[] = [
  { to: '/portaria', label: 'Portaria e QR Code', icon: QrCode, match: ['/portaria'] },
]

/** Estrutura autenticada: barra lateral por perfil + conteúdo da página. */
export function AppLayout() {
  const { user, logout } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  if (!user) return null
  const isPorter = user.role === 'porter'
  const items = isPorter ? porterItems : adminItems

  const onLogout = async () => {
    try {
      await logout()
    } catch {
      toast.error('Não foi possível encerrar a sessão no servidor.')
    }
    navigate('/login', { replace: true })
  }

  return (
    <Shell>
      <SkipLink href="#conteudo">Ir para o conteúdo</SkipLink>
      <Sidebar>
        <SidebarTop>
          <Brand tone="light" />
          <MenuButton
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-principal"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </MenuButton>
        </SidebarTop>
        <SidebarBody id="menu-principal" $open={open}>
          <Caption>{isPorter ? 'PORTARIA' : 'GESTÃO DE ACESSOS'}</Caption>
          <Nav aria-label="Navegação principal">
            {items.map(({ to, label, icon: Icon, match }) => {
              const current = match.some((m) => pathname === m || pathname.startsWith(`${m}/`))
              return (
                <NavLink
                  key={to}
                  to={to}
                  aria-current={current ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  <Icon size={18} aria-hidden="true" />
                  {label}
                </NavLink>
              )
            })}
          </Nav>
          <Account>
            <div className="name">{user.name}</div>
            <span className="role">{roleLabel[user.role]}</span>
            <button type="button" onClick={onLogout}>
              <LogOut size={16} aria-hidden="true" />
              Sair da conta
            </button>
          </Account>
        </SidebarBody>
      </Sidebar>
      <Main>
        <Content id="conteudo" tabIndex={-1}>
          <Outlet />
        </Content>
        <Footer>
          CondoRoute · Gestão e orientação de acesso · Use somente informações verificadas
        </Footer>
      </Main>
    </Shell>
  )
}
