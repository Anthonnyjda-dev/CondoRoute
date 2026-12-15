import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'
import { ConfirmDialog } from './ConfirmDialog'
import { Input } from './Input'
import { Pagination } from './Pagination'
import { Select } from './Select'
import { ThemeToggle } from './ThemeToggle'
import { THEME_STORAGE_KEY } from '../contexts/ThemeContext'
import { renderWithProviders } from '../test/utils'

describe('Button', () => {
  it('bloqueia cliques enquanto carrega', async () => {
    const onClick = vi.fn()
    renderWithProviders(
      <Button loading onClick={onClick}>
        Salvar
      </Button>,
    )
    const button = screen.getByRole('button', { name: /Salvar/ })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    // O CSS já remove eventos de ponteiro; força o clique para provar que o
    // `disabled` também impede a ação.
    await userEvent.setup({ pointerEventsCheck: 0 }).click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('usa type="button" por padrão para não enviar formulários sem querer', () => {
    renderWithProviders(<Button>Ok</Button>)
    expect(screen.getByRole('button', { name: 'Ok' })).toHaveAttribute('type', 'button')
  })
})

describe('Input e Select', () => {
  it('associa rótulo, dica e erro ao campo', () => {
    renderWithProviders(<Input label="E-mail" hint="Use o e-mail do trabalho" error="E-mail inválido" />)
    const input = screen.getByLabelText('E-mail')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    const described = input.getAttribute('aria-describedby') ?? ''
    expect(described.split(' ')).toHaveLength(2)
    expect(document.getElementById(described.split(' ')[0]!)).toHaveTextContent('E-mail inválido')
  })

  it('Select mostra opção vazia e dispara onChange', async () => {
    const onChange = vi.fn()
    renderWithProviders(
      <Select
        label="Portaria"
        placeholder="Usar localização atual"
        options={[{ value: 1, label: 'Principal' }]}
        onChange={onChange}
      />,
    )
    const select = screen.getByLabelText('Portaria')
    expect(screen.getByRole('option', { name: 'Usar localização atual' })).toHaveValue('')
    await userEvent.selectOptions(select, 'Principal')
    expect(onChange).toHaveBeenCalled()
  })
})

describe('ConfirmDialog', () => {
  it('confirma e cancela', async () => {
    const onConfirm = vi.fn()
    const onCancel = vi.fn()
    renderWithProviders(
      <ConfirmDialog
        open
        title="Revogar link"
        confirmLabel="Revogar"
        tone="danger"
        onConfirm={onConfirm}
        onCancel={onCancel}
      >
        Tem certeza?
      </ConfirmDialog>,
    )
    expect(await screen.findByRole('dialog', { name: 'Revogar link' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Revogar' }))
    expect(onConfirm).toHaveBeenCalledTimes(1)
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('não renderiza nada quando fechado', () => {
    renderWithProviders(
      <ConfirmDialog open={false} title="X" confirmLabel="Ok" onConfirm={vi.fn()} onCancel={vi.fn()}>
        corpo
      </ConfirmDialog>,
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})

describe('Pagination', () => {
  it('desabilita os limites e navega', async () => {
    const onChange = vi.fn()
    renderWithProviders(<Pagination page={1} pages={3} onChange={onChange} />)
    expect(screen.getByRole('button', { name: 'Anterior' })).toBeDisabled()
    expect(screen.getByText('Página 1 de 3')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Próxima' }))
    expect(onChange).toHaveBeenCalledWith(2)
  })
})

describe('Tema', () => {
  it('alterna claro/escuro e persiste a preferência', async () => {
    document.documentElement.dataset.theme = 'light'
    renderWithProviders(<ThemeToggle />)
    await userEvent.click(screen.getByRole('button', { name: 'Usar tema escuro' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    await userEvent.click(screen.getByRole('button', { name: 'Usar tema claro' }))
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
  })

  it('restaura a preferência salva ao montar', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    document.documentElement.dataset.theme = 'light'
    renderWithProviders(<ThemeToggle />)
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
})
