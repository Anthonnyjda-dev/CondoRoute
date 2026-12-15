import styled from 'styled-components'

/**
 * Cartão com anatomia fixa: cabeçalho (título + subtítulo + ação), divisor e
 * corpo. Bordas de 1px e quase nenhuma sombra; a hierarquia vem do espaçamento.
 */
export const PanelRoot = styled.section`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  min-width: 0;
  overflow: clip;
`

export const PanelHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(3)};
  padding: ${({ theme }) => theme.space(4)} ${({ theme }) => theme.space(5)};
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
  min-height: 64px;

  .titles {
    min-width: 0;
  }
  h2,
  h3 {
    font-size: 15px;
    font-weight: 700;
    letter-spacing: -0.2px;
    line-height: 1.3;
  }
  p {
    margin-top: 2px;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.muted};
    line-height: 1.45;
  }
  .aside {
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.space(2)};
    flex-shrink: 0;
  }

  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    padding: ${({ theme }) => theme.space(3)} ${({ theme }) => theme.space(4)};
  }
`

export const PanelBody = styled.div<{ $flush?: boolean }>`
  padding: ${({ theme, $flush }) => ($flush ? '0' : theme.space(5))};

  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    padding: ${({ theme, $flush }) => ($flush ? '0' : theme.space(4))};
  }
`

export const PanelFooter = styled.div`
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  background: ${({ theme }) => theme.colors.surfaceAlt};
`

/** Pilha vertical com espaçamento uniforme. */
export const Stack = styled.div<{ $gap?: number }>`
  display: grid;
  gap: ${({ theme, $gap = 4 }) => theme.space($gap)};
  min-width: 0;
`

/** Campos lado a lado; viram coluna única quando falta espaço. */
export const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${({ theme }) => theme.space(4)};
`

/** Colunas de painéis; uma só abaixo de `md`. */
export const Columns = styled.div<{ $ratio?: string; $sticky?: boolean }>`
  display: grid;
  grid-template-columns: ${({ $ratio = '1fr 1fr' }) => $ratio};
  gap: ${({ theme }) => theme.space(5)};
  align-items: start;

  @media (max-width: ${({ theme }) => theme.bp.md}) {
    grid-template-columns: minmax(0, 1fr);
  }
`

export const Actions = styled.div<{ $end?: boolean }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: ${({ $end }) => ($end ? 'flex-end' : 'flex-start')};
  gap: ${({ theme }) => theme.space(2)};
`

/** Espaço vertical entre blocos consecutivos de uma página. */
export const Spaced = styled.div`
  margin-top: ${({ theme }) => theme.space(5)};
`

/** Conteúdo recuado para painéis "flush". */
export const Inset = styled.div`
  padding: ${({ theme }) => theme.space(5)};
`

/** Barra de ferramentas de lista: busca/filtros à esquerda, ações à direita. */
export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(3)};
  padding: ${({ theme }) => theme.space(4)} ${({ theme }) => theme.space(5)};
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};

  .grow {
    flex: 1 1 260px;
    min-width: 0;
  }
  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    padding: ${({ theme }) => theme.space(3)} ${({ theme }) => theme.space(4)};
  }
`
