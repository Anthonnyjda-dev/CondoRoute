import type { ReactNode } from 'react'

export type PillTone = 'neutral' | 'success' | 'warning'

export interface PillProps {
  tone?: PillTone
  children: ReactNode
}
