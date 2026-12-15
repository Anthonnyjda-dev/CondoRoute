import { LocateFixed } from 'lucide-react'
import styled from 'styled-components'

const Root = styled.div<{ $tone: 'light' | 'ink' }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(2.5)};
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.8px;
  color: ${({ $tone, theme }) => ($tone === 'light' ? '#ffffff' : theme.colors.ink)};
  white-space: nowrap;

  .mark {
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 36px;
    height: 36px;
    border-radius: ${({ theme }) => theme.radius.md};
    background: linear-gradient(135deg, #17bb86, #07634f);
    color: #ffffff;
  }
  .word {
    transition: opacity ${({ theme }) => theme.motion.base};
  }
  .route {
    color: #38d1a1;
  }
`

interface BrandProps {
  tone?: 'light' | 'ink'
  /** Só o símbolo (sidebar recolhida). */
  compact?: boolean
}

export function Brand({ tone = 'ink', compact }: BrandProps) {
  return (
    <Root $tone={tone} aria-label="CondoRoute">
      <span className="mark" aria-hidden="true">
        <LocateFixed size={21} strokeWidth={2.2} />
      </span>
      <span className="word" aria-hidden="true" style={compact ? { opacity: 0 } : undefined}>
        Condo<span className="route">Route</span>
      </span>
    </Root>
  )
}
