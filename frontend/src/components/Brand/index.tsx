import { LocateFixed } from 'lucide-react'
import styled from 'styled-components'

const Root = styled.div<{ $tone: 'light' | 'ink' }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(2)};
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -1px;
  color: ${({ $tone, theme }) => ($tone === 'light' ? '#ffffff' : theme.colors.ink)};

  .mark {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: ${({ theme }) => theme.radius.md};
    background: linear-gradient(135deg, #17bb86, #07634f);
    color: #ffffff;
  }
  .route {
    color: #38d1a1;
  }
`

export function Brand({ tone = 'ink' }: { tone?: 'light' | 'ink' }) {
  return (
    <Root $tone={tone} aria-label="CondoRoute">
      <span className="mark" aria-hidden="true">
        <LocateFixed size={22} strokeWidth={2.2} />
      </span>
      <span aria-hidden="true">
        Condo<span className="route">Route</span>
      </span>
    </Root>
  )
}
