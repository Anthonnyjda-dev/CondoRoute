import styled from 'styled-components'

export const Details = styled.dl`
  margin: 0;
  display: grid;

  .who {
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.space(3)};
    padding-bottom: ${({ theme }) => theme.space(4)};
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
  }
  .who b {
    display: block;
  }
  .who span {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.muted};
  }
  div:not(.who) {
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: ${({ theme }) => theme.space(3)};
    padding: ${({ theme }) => theme.space(3)} 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
  }
  div:not(.who):last-child {
    border-bottom: 0;
  }
  dt {
    color: ${({ theme }) => theme.colors.muted};
    font-size: 13px;
  }
  dd {
    margin: 0;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
`

/** Zona de perigo: tom vermelho, ícone e texto direto. */
export const Danger = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space(3)};
  padding: ${({ theme }) => theme.space(4)};
  border: 1px solid ${({ theme }) => theme.colors.dangerLine};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.dangerBg};
  color: ${({ theme }) => theme.colors.dangerInk};

  svg {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    margin-top: 1px;
  }
  p {
    font-size: 13.5px;
    line-height: 1.6;
  }
`

export const Confirm = styled.label`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.space(3)};
  padding: ${({ theme }) => theme.space(3)} ${({ theme }) => theme.space(4)};
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  font-weight: 600;
  cursor: pointer;
  transition: border-color ${({ theme }) => theme.motion.base};

  &:hover {
    border-color: ${({ theme }) => theme.colors.danger};
  }
  input {
    width: 18px;
    height: 18px;
    margin-top: 2px;
    accent-color: ${({ theme }) => theme.colors.danger};
  }
`
