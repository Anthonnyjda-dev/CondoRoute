const dateTime = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

/** `dd/mm/aaaa hh:mm`, como a tabela de links já exibia. */
export function formatDateTime(iso: string | null): string {
  if (!iso) return '—'
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? '—' : dateTime.format(date).replace(',', '')
}

/** `1 registro` / `2 registros`. */
export function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`
}

export function roleLabel(role: string): string {
  return (
    { superadmin: 'Superadmin', admin: 'Administrador', porter: 'Porteiro' }[role] ?? role
  )
}
