import { Moon, Sun } from 'lucide-react'
import styled from 'styled-components'
import { useTheme } from '../../contexts/ThemeContext'

const Toggle = styled.button`
  display: inline-grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.muted};
  transition:
    color ${({ theme }) => theme.motion.fast},
    background ${({ theme }) => theme.motion.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.ink};
    background: ${({ theme }) => theme.colors.surfaceAlt};
  }
`

export function ThemeToggle() {
  const { mode, toggle } = useTheme()
  const next = mode === 'dark' ? 'claro' : 'escuro'
  return (
    <Toggle type="button" onClick={toggle} aria-label={`Usar tema ${next}`} title={`Tema ${next}`}>
      {mode === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </Toggle>
  )
}
