import type { SessionUser } from '../../types/api'

export interface TopbarProps {
  user: SessionUser
  /** Ex.: "Painel administrativo" ou "Painel da portaria". */
  area: string
  onLogout: () => void
}
