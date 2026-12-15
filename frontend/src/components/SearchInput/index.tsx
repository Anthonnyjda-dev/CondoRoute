import { Search, X } from 'lucide-react'
import { Clear, Wrap } from './styles'
import type { SearchInputProps } from './types'

/** Campo de busca/filtro com ícone e botão de limpar. */
export function SearchInput({ value, onChange, placeholder = 'Buscar…', label, width }: SearchInputProps) {
  return (
    <Wrap style={width ? { width } : undefined}>
      <Search className="lead" size={16} aria-hidden="true" />
      <input
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <Clear type="button" aria-label="Limpar campo de busca" onClick={() => onChange('')}>
          <X size={14} aria-hidden="true" />
        </Clear>
      )}
    </Wrap>
  )
}
