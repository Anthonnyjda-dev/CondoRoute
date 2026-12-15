import styled from 'styled-components'

/** Formulários de uma conta ficam numa coluna estreita e centrada. */
export const Narrow = styled.div`
  max-width: 640px;
`

export const Who = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(3)};
  padding: ${({ theme }) => theme.space(3)} ${({ theme }) => theme.space(4)};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surfaceAlt};

  b {
    display: block;
    margin-bottom: 2px;
  }
`
