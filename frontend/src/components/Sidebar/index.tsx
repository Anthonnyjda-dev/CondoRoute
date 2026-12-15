import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { PanelLeftClose } from 'lucide-react'
import { useSidebar } from '../../contexts/SidebarContext'
import { Brand } from '../Brand'
import { Tooltip } from '../Tooltip'
import { Aside, Caption, Collapse, Glide, Group, HideWhenCollapsed, Link, Nav, Overlay } from './styles'
import type { NavItem, SidebarProps } from './types'

export type { NavGroup, NavItem } from './types'

interface Box {
  top: number
  height: number
}

const isCurrent = (item: NavItem, pathname: string) =>
  item.match.some((m) => pathname === m || pathname.startsWith(`${m}/`))

/**
 * Barra lateral recolhível: grupos com legenda, item ativo destacado por um
 * realce deslizante, hover que "plana" entre itens, tooltips quando recolhida
 * e botão "Recolher" no rodapé. A preferência vem de `SidebarContext`.
 */
export function Sidebar({ groups, pathname }: SidebarProps) {
  const { collapsed, toggle, mobileOpen, closeMobile } = useSidebar()
  const refs = useRef(new Map<string, HTMLAnchorElement>())
  const [active, setActive] = useState<Box | null>(null)
  const [hover, setHover] = useState<Box | null>(null)

  const activeItem = groups.flatMap((g) => g.items).find((i) => isCurrent(i, pathname))

  const measure = useCallback(
    (to: string): Box | null => {
      const el = refs.current.get(to)
      return el ? { top: el.offsetTop, height: el.offsetHeight } : null
    },
    [],
  )

  useLayoutEffect(() => {
    setActive(activeItem ? measure(activeItem.to) : null)
  }, [activeItem, measure, collapsed, groups])

  return (
    <>
      <Overlay $open={mobileOpen} onClick={closeMobile} aria-hidden="true" />
      <Aside $collapsed={collapsed} $open={mobileOpen} aria-label="Barra lateral">
        <div className="brand">
          <Brand tone="light" compact={collapsed} />
        </div>
        <div className="scroll">
          <Nav aria-label="Navegação principal" onMouseLeave={() => setHover(null)}>
            {active && (
              <Glide
                $kind="active"
                aria-hidden="true"
                style={{ height: active.height, transform: `translateY(${active.top}px)` }}
              />
            )}
            {hover && (
              <Glide
                $kind="hover"
                aria-hidden="true"
                style={{ height: hover.height, transform: `translateY(${hover.top}px)` }}
              />
            )}
            {groups.map((group) => (
              <Group key={group.label}>
                <Caption $collapsed={collapsed}>
                  <span className="text">{group.label}</span>
                </Caption>
                {group.items.map((item) => {
                  const Icon = item.icon
                  const current = isCurrent(item, pathname)
                  return (
                    <Tooltip key={item.to} label={item.label} side="right" disabled={!collapsed} block>
                      <Link
                        as={RouterLink}
                        to={item.to}
                        ref={(el: HTMLAnchorElement | null) => {
                          if (el) refs.current.set(item.to, el)
                          else refs.current.delete(item.to)
                        }}
                        aria-current={current ? 'page' : undefined}
                        onMouseEnter={() => setHover(measure(item.to))}
                        onFocus={() => setHover(measure(item.to))}
                      >
                        <span className="icon">
                          <Icon aria-hidden="true" strokeWidth={1.9} />
                        </span>
                        <HideWhenCollapsed className="label" $collapsed={collapsed}>
                          {item.label}
                        </HideWhenCollapsed>
                      </Link>
                    </Tooltip>
                  )
                })}
              </Group>
            ))}
          </Nav>
        </div>
        <div className="foot">
          <Tooltip label="Expandir menu" side="right" disabled={!collapsed} block>
            <Collapse
              type="button"
              $collapsed={collapsed}
              onClick={toggle}
              aria-pressed={collapsed}
              aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'}
            >
              <span className="icon">
                <PanelLeftClose aria-hidden="true" strokeWidth={1.9} />
              </span>
              <HideWhenCollapsed $collapsed={collapsed}>Recolher</HideWhenCollapsed>
            </Collapse>
          </Tooltip>
        </div>
      </Aside>
    </>
  )
}
