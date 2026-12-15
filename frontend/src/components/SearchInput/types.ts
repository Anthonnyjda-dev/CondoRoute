export interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  /** Nome acessível (obrigatório: o campo não tem rótulo visível). */
  label: string
  width?: number | string
}
