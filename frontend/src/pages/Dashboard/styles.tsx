import styled from 'styled-components'

export const Hero = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(5)};
  margin-bottom: ${({ theme }) => theme.space(6)};
  padding: ${({ theme }) => theme.space(7)} ${({ theme }) => theme.space(8)};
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
    max-width: 30ch;
    margin: ${({ theme }) => theme.space(2)} 0;
    font-size: 24px;
    line-height: 1.25;
    letter-spacing: -0.5px;
  }
  p {
    font-size: 13.5px;
    color: ${({ theme }) => theme.colors.brandText};
  }

  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    flex-direction: column;
    align-items: flex-start;
    padding: ${({ theme }) => theme.space(5)};
  }
`

export const Steps = styled.ol`
  list-style: none;
  margin: 0 0 ${({ theme }) => theme.space(5)};
  padding: 0;
  display: grid;
  gap: ${({ theme }) => theme.space(4)};

  li {
    display: grid;
    grid-template-columns: 32px 1fr;
    gap: ${({ theme }) => theme.space(3)};
    align-items: start;
  }
  .num {
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.successBg};
    color: ${({ theme }) => theme.colors.successInk};
    font-size: 12px;
    font-weight: 700;
  }
  b {
    display: block;
    font-size: 14px;
  }
  p {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.muted};
  }
`
