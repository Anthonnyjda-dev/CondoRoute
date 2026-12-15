import styled from 'styled-components'

export const PorterIntro = styled.section`
  margin-bottom: ${({ theme }) => theme.space(5)};
  padding: ${({ theme }) => theme.space(5)} ${({ theme }) => theme.space(6)};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.brand};
  color: #ffffff;

  .eyebrow {
    font-size: 10.5px;
    font-weight: 800;
    letter-spacing: 1.2px;
    color: #9aefd4;
  }
  h2 {
    margin: ${({ theme }) => theme.space(2)} 0;
    font-size: 22px;
    letter-spacing: -0.4px;
  }
  p {
    color: ${({ theme }) => theme.colors.brandText};
    line-height: 1.55;
  }
`

export const QrBox = styled.div`
  display: grid;
  justify-items: center;
  gap: ${({ theme }) => theme.space(3)};
  padding: ${({ theme }) => theme.space(2)};
  text-align: center;

  /* O QR é sempre exibido sobre branco, em qualquer tema, para ser lido. */
  img {
    width: 220px;
    max-width: 100%;
    padding: ${({ theme }) => theme.space(3)};
    background: #ffffff;
    border-radius: ${({ theme }) => theme.radius.md};
    border: 1px solid ${({ theme }) => theme.colors.line};
  }
  small {
    color: ${({ theme }) => theme.colors.muted};
    max-width: 36ch;
  }
`

export const RowActions = styled.div<{ $center?: boolean }>`
  display: flex;
  justify-content: ${({ $center }) => ($center ? 'center' : 'flex-start')};
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space(2)};
`
