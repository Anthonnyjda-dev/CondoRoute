import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Trash2 } from 'lucide-react'
import { Button } from './Button'
import { ConfirmDialog } from './ConfirmDialog'
import { EmptyState } from './EmptyState'
import { Input } from './Input'
import { Menu } from './Menu'
import { Pagination, pageItems } from './Pagination'
import { Select } from './Select'
import { Skeleton, SkeletonGroup } from './Skeleton'
import { Tabs } from './Tabs'
import { ThemeToggle } from './ThemeToggle'
import { Tooltip } from './Tooltip'
import { THEME_STORAGE_KEY } from '../contexts/ThemeContext'
import { renderWithProviders } from '../test/utils'

describe('Button', () => {
  it('bloqueia cliques enquanto carrega e mantém o rótulo', async () => {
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

  it.each(['create', 'save', 'edit', 'delete', 'cancel', 'view', 'back', 'generate'] as const)(
    'a intenção "%s" traz um ícone',
    (intent) => {
      renderWithProviders(<Button intent={intent}>Ação</Button>)
      expect(screen.getByRole('button', { name: 'Ação' }).querySelector('svg')).not.toBeNull()
    },
  )

  it('permite trocar ou remover o ícone da intenção', () => {
    renderWithProviders(
      <>
        <Button intent="delete" icon={false}>
          Sem ícone
        </Button>
        <Button intent="neutral" icon={<Trash2 data-testid="custom" />}>
          Custom
        </Button>
      </>,
    )
    expect(screen.getByRole('button', { name: 'Sem ícone' }).querySelector('svg')).toBeNull()
    expect(screen.getByTestId('custom')).toBeInTheDocument()
  })

  it('só com ícone, o texto vira rótulo acessível e tooltip', async () => {
    renderWithProviders(
      <Button intent="edit" iconOnly>
        Editar item
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Editar item' })
    expect(button).not.toHaveTextContent('Editar item')
    await userEvent.hover(button)
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Editar item')
  })
})

describe('Tooltip', () => {
  it('abre com atraso, fecha ao sair e com Esc', async () => {
    renderWithProviders(
      <Tooltip label="Dica">
        <button>alvo</button>
      </Tooltip>,
    )
    const target = screen.getByRole('button', { name: 'alvo' })
    await userEvent.hover(target)
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument() // ainda no atraso de 200 ms
    const tip = await screen.findByRole('tooltip')
    expect(tip).toHaveTextContent('Dica')
    expect(target).toHaveAttribute('aria-describedby', tip.id)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument())
  })

  it('abre com o foco do teclado e respeita `disabled`', async () => {
    renderWithProviders(
      <>
        <Tooltip label="Foco">
          <button>a</button>
        </Tooltip>
        <Tooltip label="Nunca" disabled>
          <button>b</button>
        </Tooltip>
      </>,
    )
    await userEvent.tab()
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Foco')
    await userEvent.tab()
    await new Promise((r) => setTimeout(r, 350))
    expect(screen.queryByText('Nunca')).not.toBeInTheDocument()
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
        intent="revoke"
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
  it('calcula os números exibidos com reticências', () => {
    expect(pageItems(1, 5)).toEqual([1, 2, 3, 4, 5])
    expect(pageItems(1, 12)).toEqual([1, 2, 'gap', 12])
    expect(pageItems(6, 12)).toEqual([1, 'gap', 5, 6, 7, 'gap', 12])
    expect(pageItems(12, 12)).toEqual([1, 'gap', 11, 12])
  })

  it('destaca a página atual, informa o intervalo e navega', async () => {
    const onChange = vi.fn()
    renderWithProviders(
      <Pagination label="Paginação de links" page={2} pages={3} total={23} pageSize={10} onChange={onChange} />,
    )
    const nav = screen.getByRole('navigation', { name: 'Paginação de links' })
    expect(nav).toHaveTextContent('Mostrando 11–20 de 23')
    expect(within(nav).getByRole('button', { name: 'Página 2' })).toHaveAttribute('aria-current', 'page')
    await userEvent.click(within(nav).getByRole('button', { name: 'Página 3' }))
    expect(onChange).toHaveBeenLastCalledWith(3)
    await userEvent.click(within(nav).getByRole('button', { name: 'Página anterior' }))
    expect(onChange).toHaveBeenLastCalledWith(1)
  })

  it('desabilita os limites e não repete a página atual', async () => {
    const onChange = vi.fn()
    renderWithProviders(
      <Pagination label="p" page={1} pages={2} total={12} pageSize={10} onChange={onChange} />,
    )
    expect(screen.getByRole('button', { name: 'Página anterior' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Próxima página' })).toBeEnabled()
    await userEvent.click(screen.getByRole('button', { name: 'Página 1' }))
    expect(onChange).not.toHaveBeenCalled()
  })

  it('não aparece sem registros', () => {
    renderWithProviders(<Pagination label="p" page={1} pages={1} total={0} pageSize={10} onChange={vi.fn()} />)
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
  })
})

describe('Tabs', () => {
  it('troca de aba por clique e por setas', async () => {
    const onChange = vi.fn()
    renderWithProviders(
      <Tabs
        label="Seções"
        value="a"
        onChange={onChange}
        items={[
          { id: 'a', label: 'Primeira', count: 3 },
          { id: 'b', label: 'Segunda' },
        ]}
      />,
    )
    const first = screen.getByRole('tab', { name: /Primeira/ })
    expect(first).toHaveAttribute('aria-selected', 'true')
    first.focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(onChange).toHaveBeenLastCalledWith('b')
    await userEvent.click(screen.getByRole('tab', { name: 'Segunda' }))
    expect(onChange).toHaveBeenLastCalledWith('b')
  })
})

describe('Menu', () => {
  it('abre, navega por setas, executa a ação e devolve o foco', async () => {
    const first = vi.fn()
    renderWithProviders(
      <Menu
        label="Conta"
        trigger="Eu"
        items={[
          { id: 'a', label: 'Primeira', onSelect: first },
          { id: 'b', label: 'Sair', onSelect: vi.fn(), danger: true },
        ]}
      />,
    )
    const trigger = screen.getByRole('button', { name: 'Conta' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    const items = screen.getAllByRole('menuitem')
    expect(items[0]).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    expect(items[1]).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
    await userEvent.click(trigger)
    await userEvent.click(screen.getByRole('menuitem', { name: 'Primeira' }))
    expect(first).toHaveBeenCalledTimes(1)
  })

  it('fecha ao clicar fora', async () => {
    renderWithProviders(
      <>
        <Menu label="Conta" trigger="Eu" items={[{ id: 'a', label: 'Item', onSelect: vi.fn() }]} />
        <p>fora</p>
      </>,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Conta' }))
    expect(screen.getByRole('menu')).toBeInTheDocument()
    await userEvent.click(screen.getByText('fora'))
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })
})

describe('Estados de carregamento e vazio', () => {
  it('SkeletonGroup anuncia o carregamento uma vez e esconde os blocos', () => {
    renderWithProviders(
      <SkeletonGroup label="Carregando links">
        <Skeleton />
        <Skeleton />
      </SkeletonGroup>,
    )
    expect(screen.getByRole('status', { name: 'Carregando links' })).toHaveAttribute('aria-busy', 'true')
  })

  it('EmptyState de erro é anunciado como alerta', () => {
    renderWithProviders(
      <EmptyState kind="error" title="Falhou">
        detalhe
      </EmptyState>,
    )
    expect(screen.getByRole('alert')).toHaveTextContent('Falhou')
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
