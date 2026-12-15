import styled, { css } from 'styled-components'

export const FieldWrap = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space(1.5)};
  min-width: 0;
`

export const Label = styled.label`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
`

export const Hint = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.5;
`

export const ErrorText = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.dangerInk};
`

export const controlStyles = css<{ $invalid?: boolean }>`
  width: 100%;
  height: ${({ theme }) => theme.control.md};
  padding: 0 ${({ theme }) => theme.space(3)};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.ink};
  border: 1px solid
    ${({ theme, $invalid }) => ($invalid ? theme.colors.danger : theme.colors.border)};
  border-radius: ${({ theme }) => theme.radius.md};
  transition:
    border-color ${({ theme }) => theme.motion.fast},
    box-shadow ${({ theme }) => theme.motion.fast};

  &::placeholder {
    color: ${({ theme }) => theme.colors.muted};
    opacity: 0.8;
  }
  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.muted};
  }
  &:focus-visible {
    outline: none;
    border-color: ${({ theme }) => theme.colors.teal};
    box-shadow: 0 0 0 3px color-mix(in srgb, ${({ theme }) => theme.colors.teal} 28%, transparent);
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`
