import styled from 'styled-components'

export const PanelRoot = styled.section<{ $flush?: boolean }>`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  padding: ${({ theme, $flush }) => ($flush ? 0 : theme.space(6))};
  min-width: 0;

  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    padding: ${({ theme, $flush }) => ($flush ? 0 : theme.space(4))};
  }
`

export const PanelHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(3)};
  margin-bottom: ${({ theme }) => theme.space(4)};

  h2,
  h3 {
    font-size: 16px;
    font-weight: 700;
    letter-spacing: -0.2px;
  }
`

export const PanelDescription = styled.p`
  margin: -${({ theme }) => theme.space(2)} 0 ${({ theme }) => theme.space(4)};
  font-size: 13px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.muted};
`

/** Pilha vertical com espaçamento uniforme. */
export const Stack = styled.div<{ $gap?: number }>`
  display: grid;
  gap: ${({ theme, $gap = 4 }) => theme.space($gap)};
  min-width: 0;
`

/** Campos lado a lado que viram coluna única no celular. */
export const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: ${({ theme }) => theme.space(4)};
`

/** Duas colunas de painéis; uma só abaixo de `md`. */
export const Columns = styled.div<{ $ratio?: string }>`
  display: grid;
  grid-template-columns: ${({ $ratio = '1fr 1fr' }) => $ratio};
  gap: ${({ theme }) => theme.space(5)};
  align-items: start;

  @media (max-width: ${({ theme }) => theme.bp.md}) {
    grid-template-columns: minmax(0, 1fr);
  }
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.space(2)};
`

/** Espaço vertical entre painéis consecutivos. */
export const Spaced = styled.div`
  margin-top: ${({ theme }) => theme.space(6)};
`

/** Conteúdo recuado para painéis "flush" (tabelas de borda a borda). */
export const Inset = styled.div`
  padding: 0 ${({ theme }) => theme.space(6)} ${({ theme }) => theme.space(6)};
`

/** Formulário de uma linha (campo + botão) dentro de um painel "flush". */
export const InlineForm = styled.form`
  padding: 0 ${({ theme }) => theme.space(6)} ${({ theme }) => theme.space(5)};

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: ${({ theme }) => theme.space(3)};
  }
  .grow {
    flex: 1 1 280px;
  }
`
