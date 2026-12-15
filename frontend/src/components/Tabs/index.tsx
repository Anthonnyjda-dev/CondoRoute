import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Indicator, List, Tab } from './styles'
import type { TabsProps } from './types'

export type { TabItem } from './types'

/** Abas com indicador deslizante e navegação por setas (WAI-ARIA tabs). */
export function Tabs({ items, value, onChange, label }: TabsProps) {
  const refs = useRef(new Map<string, HTMLButtonElement>())
  const [bar, setBar] = useState({ x: 0, w: 0 })

  useLayoutEffect(() => {
    const measure = () => {
      const el = refs.current.get(value)
      if (el) setBar({ x: el.offsetLeft, w: el.offsetWidth })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [value, items])

  const onKeyDown = (e: KeyboardEvent) => {
    const i = items.findIndex((t) => t.id === value)
    const move = (n: number) => {
      const next = items[(i + n + items.length) % items.length]
      if (next) {
        onChange(next.id)
        refs.current.get(next.id)?.focus()
      }
    }
    if (e.key === 'ArrowRight') move(1)
    else if (e.key === 'ArrowLeft') move(-1)
    else if (e.key === 'Home') move(-i)
    else if (e.key === 'End') move(items.length - 1 - i)
    else return
    e.preventDefault()
  }

  return (
    <List role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {items.map(({ id, label: text, count, icon: Icon }) => (
        <Tab
          key={id}
          ref={(el) => {
            if (el) refs.current.set(id, el)
            else refs.current.delete(id)
          }}
          type="button"
          role="tab"
          id={`tab-${id}`}
          aria-selected={value === id}
          aria-controls={`panel-${id}`}
          tabIndex={value === id ? 0 : -1}
          onClick={() => onChange(id)}
        >
          {Icon && <Icon aria-hidden="true" />}
          {text}
          {count !== undefined && <span className="count">{count}</span>}
        </Tab>
      ))}
      <Indicator aria-hidden="true" style={{ transform: `translateX(${bar.x}px)`, width: bar.w }} />
    </List>
  )
}
