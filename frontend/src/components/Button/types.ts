import type { ButtonHTMLAttributes, ReactNode } from 'react'

/**
 * Intenções de ação. Cada uma define cor e ícone padrão, para que o mesmo tipo
 * de ação tenha sempre a mesma aparência em todas as telas.
 */
export type Intent =
  | 'create' // Cadastrar        — primária, "+"
  | 'generate' // Gerar QR Code  — primária, QR
  | 'primary' // Ação principal genérica — primária, sem ícone
  | 'save' // Salvar            — verde, disquete
  | 'approve' // Aprovar        — verde, check
  | 'edit' // Editar            — destaque (tonal), lápis
  | 'reactivate' // Reativar    — destaque (tonal), seta circular
  | 'delete' // Excluir         — vermelho, lixeira
  | 'reject' // Reprovar        — vermelho, X
  | 'revoke' // Revogar         — vermelho, proibido
  | 'cancel' // Cancelar        — neutro, X
  | 'view' // Visualizar        — neutro, olho
  | 'back' // Voltar            — neutro, seta
  | 'download' // Baixar        — neutro, download
  | 'external' // Abrir fora    — neutro, link externo
  | 'copy' // Copiar            — neutro, copiar
  | 'neutral' // Neutro genérico — neutro, sem ícone
  | 'ghost' // Discreto, sem borda (ações dentro de campos)

export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonOptions {
  intent?: Intent
  size?: ButtonSize
  fullWidth?: boolean
  /** Substitui o ícone da intenção; `false` remove. */
  icon?: ReactNode | false
  /** Mostra só o ícone (o texto vira rótulo acessível e tooltip). */
  iconOnly?: boolean
  /** Esconde o texto em telas estreitas, mantendo o ícone. */
  collapseLabel?: boolean
  /** Destaque sólido para ações destrutivas de confirmação. */
  solid?: boolean
}

export interface ButtonProps
  extends ButtonOptions,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  loading?: boolean
  children: ReactNode
}
