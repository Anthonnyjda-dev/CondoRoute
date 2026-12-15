import styled from 'styled-components'

export const Steps = styled.ol`
  position: relative;
  list-style: none;
  margin: 0 0 ${({ theme }) => theme.space(5)};
  padding: 0;
  display: grid;
  gap: ${({ theme }) => theme.space(5)};

  li {
    position: relative;
    display: grid;
    grid-template-columns: 32px 1fr;
    gap: ${({ theme }) => theme.space(3)};
    align-items: start;
  }
  /* Linha que liga um passo ao seguinte. */
  li:not(:last-child)::before {
    content: '';
    position: absolute;
    left: 15px;
    top: 34px;
    bottom: -${({ theme }) => theme.space(5)};
    width: 2px;
    background: ${({ theme }) => theme.colors.line};
  }
  .num {
    position: relative;
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.accentBg};
    color: ${({ theme }) => theme.colors.accentInk};
    border: 1px solid ${({ theme }) => theme.colors.accentLine};
    font-size: 12px;
    font-weight: 700;
  }
  b {
    display: block;
    font-size: 14px;
    line-height: 1.3;
  }
  p {
    margin-top: 2px;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.muted};
  }
`

export const CondoName = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(3)};

  .tile {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    flex-shrink: 0;
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.accentBg};
    color: ${({ theme }) => theme.colors.accentInk};
  }
  .tile svg {
    width: 18px;
    height: 18px;
  }
`
