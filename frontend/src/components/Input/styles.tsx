import styled from 'styled-components'
import { controlStyles } from '../Field/styles'

export const StyledInput = styled.input<{ $invalid?: boolean }>`
  ${controlStyles}
`
