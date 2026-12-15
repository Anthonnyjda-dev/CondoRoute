import styled from 'styled-components'

export const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(3)};
  height: ${({ theme }) => theme.layout.topbar}px;
  padding: 0 ${({ theme }) => theme.space(6)};
  background: color-mix(in srgb, ${({ theme }) => theme.colors.surface} 88%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};

  .left,
  .right {
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.space(3)};
    min-width: 0;
  }
  .area {
    font-size: 14px;
    font-weight: 650;
    letter-spacing: -0.2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .menu-button {
    display: none;
  }

  @media (max-width: 900px) {
    padding: 0 ${({ theme }) => theme.space(3)};
    .menu-button {
      display: inline-flex;
    }
  }
`

export const Who = styled.span`
  display: grid;
  line-height: 1.25;
  min-width: 0;

  b {
    font-size: 13.5px;
    font-weight: 650;
    max-width: 180px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  small {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.muted};
  }
  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    display: none;
  }
`

export const Account = styled.div`
  display: grid;
  gap: 2px;
  font-size: 13px;

  b {
    font-size: 14px;
  }
  span {
    color: ${({ theme }) => theme.colors.muted};
    overflow-wrap: anywhere;
  }
`
