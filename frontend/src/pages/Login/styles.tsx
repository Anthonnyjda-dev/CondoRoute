import styled from 'styled-components'

export const Screen = styled.div`
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: ${({ theme }) => theme.space(5)};
  background: radial-gradient(
    circle at 80% 5%,
    var(--cr-login-glow),
    ${({ theme }) => theme.colors.bg} 55%
  );
`

export const Card = styled.main`
  width: 100%;
  max-width: 440px;
  padding: ${({ theme }) => theme.space(9)};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.overlay};

  h1 {
    margin: ${({ theme }) => theme.space(2)} 0 ${({ theme }) => theme.space(1)};
    font-size: 26px;
    letter-spacing: -0.7px;
  }

  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    padding: ${({ theme }) => theme.space(6)};
  }
`

export const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${({ theme }) => theme.space(8)};
`

export const Eyebrow = styled.div`
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 1.2px;
  color: ${({ theme }) => theme.colors.link};
`

export const Lead = styled.p`
  font-size: 13.5px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.muted};
`

export const Form = styled.form`
  display: grid;
  gap: ${({ theme }) => theme.space(4)};
  margin-top: ${({ theme }) => theme.space(5)};
`

export const Areas = styled.fieldset`
  border: 0;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.space(2.5)};

  legend {
    font-size: 13px;
    font-weight: 600;
    margin-bottom: ${({ theme }) => theme.space(2)};
    padding: 0;
  }
  label {
    cursor: pointer;
  }
  input {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
  }
  span {
    display: block;
    min-height: 64px;
    padding: ${({ theme }) => theme.space(3)};
    border: 1.5px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.surface};
    font-weight: 600;
    transition:
      border-color ${({ theme }) => theme.motion.fast},
      background ${({ theme }) => theme.motion.fast};
  }
  label:hover span {
    border-color: ${({ theme }) => theme.colors.muted};
  }
  small {
    display: block;
    margin-top: 2px;
    font-size: 11.5px;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.muted};
  }
  input:checked + span {
    border-color: ${({ theme }) => theme.colors.green};
    background: ${({ theme }) => theme.colors.successBg};
    box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.green};
  }
  input:focus-visible + span {
    outline: 3px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 2px;
  }
`

export const Footnote = styled.p`
  margin-top: ${({ theme }) => theme.space(5)};
  font-size: 12px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.muted};
`
