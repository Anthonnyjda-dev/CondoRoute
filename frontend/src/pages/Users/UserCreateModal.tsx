import { useState, type FormEvent } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Button } from '../../components/Button'
import { Input } from '../../components/Input'
import { Modal } from '../../components/Modal'
import { Notice } from '../../components/Notice'
import { FormRow, Stack } from '../../components/Panel'
import { Select } from '../../components/Select'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../../contexts/ToastContext'
import { keys } from '../../hooks/queries'
import { errorMessage } from '../../hooks/useErrorMessage'
import { api } from '../../services/api'

interface UserCreateModalProps {
  condos: { id: number; name: string }[]
  onClose: () => void
}

/** Cadastro de usuário. Admin cria só porteiros; superadmin também cria admins. */
export function UserCreateModal({ condos, onClose }: UserCreateModalProps) {
  const { user } = useAuth()
  const toast = useToast()
  const queryClient = useQueryClient()
  const isSuper = user?.role === 'superadmin'

  const [condoId, setCondoId] = useState(String(condos[0]?.id ?? ''))
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'admin' | 'porter'>(isSuper ? 'admin' : 'porter')
  const [error, setError] = useState('')

  const create = useMutation({
    mutationFn: () => api.createUser({ condo_id: Number(condoId), name, email, password, role }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: keys.users })
      toast.success('Usuário criado.')
      onClose()
    },
    onError: (e) => setError(errorMessage(e)),
  })

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    setError('')
    create.mutate()
  }

  return (
    <Modal
      open
      title="Novo usuário"
      onClose={onClose}
      width={560}
      footer={
        <>
          <Button intent="cancel" onClick={onClose} disabled={create.isPending}>
            Cancelar
          </Button>
          <Button type="submit" form="user-create-form" intent="create" loading={create.isPending}>
            Criar usuário
          </Button>
        </>
      }
    >
      <form id="user-create-form" onSubmit={onSubmit}>
        <Stack $gap={4}>
          {error && <Notice tone="danger">{error}</Notice>}
          <FormRow>
            <Select
              label="Condomínio"
              required
              value={condoId}
              onChange={(e) => setCondoId(e.target.value)}
              options={condos.map((c) => ({ value: c.id, label: c.name }))}
            />
            <Select
              label="Perfil"
              value={role}
              onChange={(e) => setRole(e.target.value as 'admin' | 'porter')}
              options={[
                ...(isSuper ? [{ value: 'admin', label: 'Administrador' }] : []),
                { value: 'porter', label: 'Porteiro' },
              ]}
            />
          </FormRow>
          <FormRow>
            <Input label="Nome" required autoFocus value={name} onChange={(e) => setName(e.target.value)} />
            <Input
              label="E-mail"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormRow>
          <Input
            label="Senha inicial (mínimo 12 caracteres)"
            type="password"
            required
            minLength={12}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Stack>
      </form>
    </Modal>
  )
}
