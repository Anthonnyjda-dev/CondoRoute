import styled from 'styled-components'

export const Mono = styled.span`
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.ink};
`

export const GateGrid = styled.ul`
  list-style: none;
  margin: 0;
  padding: ${({ theme }) => theme.space(5)};
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: ${({ theme }) => theme.space(3)};

  li {
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.space(3)};
    padding: ${({ theme }) => theme.space(4)};
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radius.lg};
    background: ${({ theme }) => theme.colors.surfaceAlt};
    transition: border-color ${({ theme }) => theme.motion.base};
  }
  li:hover {
    border-color: ${({ theme }) => theme.colors.border};
  }
  .tile {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    flex-shrink: 0;
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.infoBg};
    color: ${({ theme }) => theme.colors.infoInk};
  }
  .tile svg {
    width: 20px;
    height: 20px;
  }
  b {
    display: block;
    line-height: 1.3;
  }
  small {
    display: block;
    margin-top: 2px;
    font-size: 12.5px;
    color: ${({ theme }) => theme.colors.muted};
    font-variant-numeric: tabular-nums;
  }
`

export const TabBody = styled.div`
  margin-top: ${({ theme }) => theme.space(5)};
`
