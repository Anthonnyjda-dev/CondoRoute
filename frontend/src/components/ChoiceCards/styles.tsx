import styled from 'styled-components'

export const Group = styled.fieldset<{ $cols: number }>`
  border: 0;
  margin: 0;
  padding: 0;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(${({ $cols }) => $cols}, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space(2.5)};

  legend {
    padding: 0;
    margin-bottom: ${({ theme }) => theme.space(2)};
    font-size: 13px;
    font-weight: 600;
  }

  @media (max-width: 420px) {
    grid-template-columns: minmax(0, 1fr);
  }
`

/** Cartão de rádio: o input real fica oculto, mas continua focável e anunciado. */
export const Card = styled.label`
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.space(3)};
  padding: ${({ theme }) => theme.space(3)} ${({ theme }) => theme.space(3.5)};
  min-height: 64px;
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surface};
  cursor: pointer;
  transition:
    border-color ${({ theme }) => theme.motion.base},
    background ${({ theme }) => theme.motion.base},
    box-shadow ${({ theme }) => theme.motion.base};

  input {
    position: absolute;
    opacity: 0;
    inset: 0;
    cursor: pointer;
  }
  &:hover {
    border-color: ${({ theme }) => theme.colors.borderStrong};
  }
  &:has(input:checked) {
    border-color: ${({ theme }) => theme.colors.green};
    background: ${({ theme }) => theme.colors.accentBg};
    box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.green};
  }
  &:has(input:focus-visible) {
    outline: 3px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 2px;
  }
  .icon {
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 34px;
    height: 34px;
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.sunken};
    color: ${({ theme }) => theme.colors.muted};
    transition:
      background ${({ theme }) => theme.motion.base},
      color ${({ theme }) => theme.motion.base};
  }
  &:has(input:checked) .icon {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primaryInk};
  }
  .icon svg {
    width: 17px;
    height: 17px;
  }
  .text {
    min-width: 0;
  }
  strong {
    display: block;
    font-size: 14px;
  }
  small {
    display: block;
    margin-top: 1px;
    font-size: 12px;
    color: ${({ theme }) => theme.colors.muted};
  }
`
