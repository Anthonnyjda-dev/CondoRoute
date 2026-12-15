import styled, { keyframes } from 'styled-components'

const rise = keyframes`
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
`

export const EmptyRoot = styled.div<{ $bare?: boolean; $error?: boolean }>`
  display: grid;
  justify-items: center;
  gap: ${({ theme }) => theme.space(2)};
  padding: ${({ theme }) => theme.space(10)} ${({ theme }) => theme.space(5)};
  text-align: center;
  color: ${({ theme }) => theme.colors.muted};
  border: ${({ $bare, theme }) => ($bare ? '0' : `1px dashed ${theme.colors.border}`)};
  border-radius: ${({ theme }) => theme.radius.lg};
  animation: ${rise} 240ms cubic-bezier(0.2, 0.8, 0.2, 1);

  .badge {
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    margin-bottom: ${({ theme }) => theme.space(2)};
    border-radius: ${({ theme }) => theme.radius.xl};
    background: ${({ theme, $error }) => ($error ? theme.colors.dangerBg : theme.colors.accentBg)};
    color: ${({ theme, $error }) => ($error ? theme.colors.dangerInk : theme.colors.accentInk)};
    box-shadow: 0 0 0 6px
      ${({ theme, $error }) =>
        `color-mix(in srgb, ${$error ? theme.colors.danger : theme.colors.teal} 10%, transparent)`};
  }
  .badge svg {
    width: 24px;
    height: 24px;
  }
  strong {
    color: ${({ theme }) => theme.colors.ink};
    font-size: 15px;
  }
  p {
    font-size: 13.5px;
    max-width: 46ch;
    line-height: 1.55;
  }
  .action {
    margin-top: ${({ theme }) => theme.space(3)};
  }
`
