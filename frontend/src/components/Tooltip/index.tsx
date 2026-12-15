import { cloneElement, useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Bubble, Wrap } from './styles'
import type { TooltipProps, TooltipSide } from './types'

const SHOW_DELAY = 200
/** Depois de um tooltip fechar, o próximo abre sem atraso por este período. */
const SKIP_WINDOW = 300
const OFFSET = 8
let lastHidden = 0

/**
 * Tooltip próprio (cores invertidas, 200 ms de atraso, deslize de 4 px).
 * Abre com mouse e foco do teclado, fecha com Esc, rolagem ou saída.
 */
export function Tooltip({ label, side = 'top', disabled, block, children }: TooltipProps) {
  const id = useId()
  const wrap = useRef<HTMLSpanElement>(null)
  const timer = useRef<number>(0)
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)

  const hide = useCallback(() => {
    window.clearTimeout(timer.current)
    setPos((current) => {
      if (current) lastHidden = Date.now()
      return null
    })
  }, [])

  const show = useCallback(() => {
    if (disabled || !wrap.current) return
    const open = () => {
      const r = wrap.current?.getBoundingClientRect()
      if (!r) return
      const at: Record<TooltipSide, { x: number; y: number }> = {
        top: { x: r.left + r.width / 2, y: r.top - OFFSET },
        bottom: { x: r.left + r.width / 2, y: r.bottom + OFFSET },
        left: { x: r.left - OFFSET, y: r.top + r.height / 2 },
        right: { x: r.right + OFFSET, y: r.top + r.height / 2 },
      }
      setPos(at[side])
    }
    window.clearTimeout(timer.current)
    if (Date.now() - lastHidden < SKIP_WINDOW) open()
    else timer.current = window.setTimeout(open, SHOW_DELAY)
  }, [disabled, side])

  useEffect(() => {
    if (!pos) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && hide()
    document.addEventListener('keydown', onKey)
    window.addEventListener('scroll', hide, true)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', hide, true)
    }
  }, [pos, hide])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <Wrap
      ref={wrap}
      $block={block}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      onMouseDown={hide}
    >
      {cloneElement(children as React.ReactElement<Record<string, unknown>>, {
        'aria-describedby': pos ? id : undefined,
      })}
      {pos &&
        createPortal(
          <Bubble id={id} role="tooltip" $side={side} style={{ left: pos.x, top: pos.y }}>
            {label}
          </Bubble>,
          document.body,
        )}
    </Wrap>
  )
}
