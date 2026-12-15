import styled, { keyframes } from 'styled-components'
import type { TooltipSide } from './types'

const slide = {
  top: keyframes`from { opacity: 0; transform: translate(-50%, calc(-100% + 4px)); } to { opacity: 1; transform: translate(-50%, -100%); }`,
  bottom: keyframes`from { opacity: 0; transform: translate(-50%, -4px); } to { opacity: 1; transform: translate(-50%, 0); }`,
  left: keyframes`from { opacity: 0; transform: translate(calc(-100% + 4px), -50%); } to { opacity: 1; transform: translate(-100%, -50%); }`,
  right: keyframes`from { opacity: 0; transform: translate(-4px, -50%); } to { opacity: 1; transform: translate(0, -50%); }`,
}

const rest = {
  top: 'translate(-50%, -100%)',
  bottom: 'translate(-50%, 0)',
  left: 'translate(-100%, -50%)',
  right: 'translate(0, -50%)',
}

export const Wrap = styled.span<{ $block?: boolean }>`
  display: ${({ $block }) => ($block ? 'block' : 'inline-flex')};
  max-width: 100%;
`

/** Cores invertidas em relação à página: contraste alto nos dois temas. */
export const Bubble = styled.div<{ $side: TooltipSide }>`
  position: fixed;
  z-index: 1200;
  padding: 5px 9px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.tooltipBg};
  color: ${({ theme }) => theme.colors.tooltipInk};
  font-size: 12px;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
  pointer-events: none;
  box-shadow: ${({ theme }) => theme.shadow.md};
  transform: ${({ $side }) => rest[$side]};
  animation: ${({ $side }) => slide[$side]} 120ms cubic-bezier(0.23, 1, 0.32, 1);
`
