import styled from 'styled-components'

const Root = styled.span<{ $size: number }>`
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.colors.accentBg};
  color: ${({ theme }) => theme.colors.accentInk};
  border: 1px solid ${({ theme }) => theme.colors.accentLine};
  font-size: ${({ $size }) => Math.round($size * 0.38)}px;
  font-weight: 700;
  letter-spacing: 0.3px;
  user-select: none;
`

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  const first = parts[0]![0] ?? ''
  const last = parts.length > 1 ? (parts[parts.length - 1]![0] ?? '') : ''
  return (first + last).toUpperCase()
}

/** Avatar de iniciais (não há fotos de usuário no sistema). */
export function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  return (
    <Root $size={size} aria-hidden="true">
      {initials(name)}
    </Root>
  )
}
