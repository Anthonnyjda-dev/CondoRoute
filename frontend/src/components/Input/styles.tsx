import styled from 'styled-components'
import { controlStyles } from '../Field/styles'

export const Box = styled.div`
  position: relative;
  display: flex;
  align-items: center;

  .lead,
  .trail {
    position: absolute;
    display: grid;
    place-items: center;
    color: ${({ theme }) => theme.colors.muted};
  }
  .lead {
    left: 12px;
    pointer-events: none;
  }
  .lead svg {
    width: 16px;
    height: 16px;
  }
  .trail {
    right: 4px;
  }
`

export const StyledInput = styled.input<{ $invalid?: boolean; $lead?: boolean; $trail?: boolean }>`
  ${controlStyles}
  ${({ $lead }) => ($lead ? 'padding-left: 38px;' : '')}
  ${({ $trail }) => ($trail ? 'padding-right: 44px;' : '')}
`
