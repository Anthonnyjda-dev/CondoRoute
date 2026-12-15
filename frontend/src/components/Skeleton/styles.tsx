import styled, { keyframes } from 'styled-components'

const shimmer = keyframes`
  from { background-position: 200% 0; }
  to { background-position: -200% 0; }
`
const reveal = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`

export const Block = styled.span`
  display: block;
  background: linear-gradient(
    100deg,
    ${({ theme }) => theme.colors.sunken} 30%,
    ${({ theme }) => theme.colors.surfaceAlt} 50%,
    ${({ theme }) => theme.colors.sunken} 70%
  );
  background-size: 200% 100%;
  animation: ${shimmer} 1.6s linear infinite;
`

/** Invisível por 160 ms e depois surge em 250 ms. */
export const Group = styled.div`
  animation: ${reveal} 250ms ease-out 160ms both;
  display: grid;
  gap: ${({ theme }) => theme.space(4)};
`

export const Row = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(4)};
`

export const Card = styled.div`
  padding: ${({ theme }) => theme.space(5)};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surface};
  display: grid;
  gap: ${({ theme }) => theme.space(3)};
`

export const Grid = styled.div<{ $min: number }>`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${({ $min }) => $min}px, 1fr));
  gap: ${({ theme }) => theme.space(4)};
`
