import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { ChevronDown } from 'lucide-react'
import { Item, Panel, Root, Trigger } from './styles'
import type { MenuProps } from './types'

export type { MenuItem } from './types'

/**
 * Menu suspenso (botão + painel). Fecha com Esc, clique fora ou Tab; setas
 * percorrem os itens; ao fechar, o foco volta ao botão.
 */
export function Menu({ label, trigger, header, items }: MenuProps) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  useEffect(() => {
    if (open) root.current?.querySelector<HTMLButtonElement>('[role="menuitem"]')?.focus()
  }, [open])

  const close = (restore = true) => {
    setOpen(false)
    if (restore) button.current?.focus()
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (!open) return
    const nodes = [...(root.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? [])]
    const i = nodes.indexOf(document.activeElement as HTMLButtonElement)
    if (e.key === 'Escape') close()
    else if (e.key === 'Tab') close(false)
    else if (e.key === 'ArrowDown') nodes[(i + 1) % nodes.length]?.focus()
    else if (e.key === 'ArrowUp') nodes[(i - 1 + nodes.length) % nodes.length]?.focus()
    else return
    e.preventDefault()
  }

  return (
    <Root ref={root} onKeyDown={onKeyDown}>
      <Trigger
        ref={button}
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen((v) => !v)}
      >
        {trigger}
        <ChevronDown className="chev" size={16} aria-hidden="true" />
      </Trigger>
      {open && (
        <Panel id={id} role="menu" aria-label={label}>
          {header && <div className="header">{header}</div>}
          {items.map(({ id: itemId, label: text, icon: Icon, onSelect, danger }) => (
            <Item
              key={itemId}
              type="button"
              role="menuitem"
              $danger={danger}
              onClick={() => {
                close(false)
                onSelect()
              }}
            >
              {Icon && <Icon aria-hidden="true" />}
              {text}
            </Item>
          ))}
        </Panel>
      )}
    </Root>
  )
}
