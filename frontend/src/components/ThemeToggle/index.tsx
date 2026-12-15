import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'
import { Button } from '../Button'

/** Alterna claro/escuro; a escolha é salva (ver `ThemeContext`). */
export function ThemeToggle() {
  const { mode, toggle } = useTheme()
  const next = mode === 'dark' ? 'claro' : 'escuro'
  return (
    <Button
      intent="neutral"
      iconOnly
      onClick={toggle}
      icon={mode === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    >
      {`Usar tema ${next}`}
    </Button>
  )
}
