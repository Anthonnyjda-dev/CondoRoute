import { LogOut, Menu as MenuIcon } from 'lucide-react'
import { useSidebar } from '../../contexts/SidebarContext'
import { roleLabel } from '../../utils/format'
import { Avatar } from '../Avatar'
import { Button } from '../Button'
import { Menu } from '../Menu'
import { Pill } from '../Pill'
import { ThemeToggle } from '../ThemeToggle'
import { Account, Bar, Who } from './styles'
import type { TopbarProps } from './types'

/** Barra superior: área atual, tema e menu da conta (com saída da sessão). */
export function Topbar({ user, area, onLogout }: TopbarProps) {
  const { openMobile } = useSidebar()
  return (
    <Bar>
      <div className="left">
        <span className="menu-button">
          <Button intent="neutral" iconOnly icon={<MenuIcon aria-hidden="true" />} onClick={openMobile}>
            Abrir menu
          </Button>
        </span>
        <span className="area">{area}</span>
      </div>
      <div className="right">
        <ThemeToggle />
        <Menu
          label="Menu da conta"
          trigger={
            <>
              <Avatar name={user.name} />
              <Who>
                <b>{user.name}</b>
                <small>{roleLabel(user.role)}</small>
              </Who>
            </>
          }
          header={
            <Account>
              <b>{user.name}</b>
              <span>{user.email}</span>
              <div style={{ marginTop: 6 }}>
                <Pill tone="success" dot>
                  {roleLabel(user.role)}
                </Pill>
              </div>
            </Account>
          }
          items={[
            { id: 'logout', label: 'Sair da conta', icon: LogOut, onSelect: onLogout, danger: true },
          ]}
        />
      </div>
    </Bar>
  )
}
