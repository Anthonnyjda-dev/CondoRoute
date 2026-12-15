import styled from 'styled-components'

export const Wrap = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 360px;

  .lead {
    position: absolute;
    left: 12px;
    color: ${({ theme }) => theme.colors.muted};
    pointer-events: none;
  }
  input {
    width: 100%;
    height: ${({ theme }) => theme.control.md};
    padding: 0 36px 0 36px;
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.md};
    transition:
      border-color ${({ theme }) => theme.motion.fast},
      box-shadow ${({ theme }) => theme.motion.fast};
  }
  input::-webkit-search-cancel-button {
    display: none;
  }
  input::placeholder {
    color: ${({ theme }) => theme.colors.muted};
  }
  input:hover {
    border-color: ${({ theme }) => theme.colors.borderStrong};
  }
  input:focus-visible {
    outline: none;
    border-color: ${({ theme }) => theme.colors.teal};
    box-shadow: 0 0 0 3px color-mix(in srgb, ${({ theme }) => theme.colors.teal} 26%, transparent);
  }

  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    max-width: none;
  }
`

export const Clear = styled.button`
  position: absolute;
  right: 6px;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: transparent;
  color: ${({ theme }) => theme.colors.muted};
  transition:
    background ${({ theme }) => theme.motion.fast},
    color ${({ theme }) => theme.motion.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceAlt};
    color: ${({ theme }) => theme.colors.ink};
  }
`
