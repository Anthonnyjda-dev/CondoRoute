import styled from 'styled-components'

export const Root = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(4)};
  margin-bottom: ${({ theme }) => theme.space(6)};

  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    flex-direction: column-reverse;
    gap: ${({ theme }) => theme.space(3)};
  }
`

export const Heading = styled.div`
  min-width: 0;

  h1 {
    margin: ${({ theme }) => theme.space(2)} 0 ${({ theme }) => theme.space(1)};
    font-size: 28px;
    line-height: 1.15;
    font-weight: 750;
    letter-spacing: -0.8px;
  }
  p {
    font-size: 13.5px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.muted};
    max-width: 62ch;
  }
`

export const Eyebrow = styled.div`
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 1.2px;
  color: ${({ theme }) => theme.colors.link};
`

export const Aside = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(2)};
  flex-shrink: 0;
`

export const SecurePill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(1.5)};
  padding: ${({ theme }) => theme.space(2)} ${({ theme }) => theme.space(3)};
  border-radius: ${({ theme }) => theme.radius.pill};
  font-size: 12px;
  font-weight: 600;
  background: ${({ theme }) => theme.colors.successBg};
  color: ${({ theme }) => theme.colors.successInk};
`
