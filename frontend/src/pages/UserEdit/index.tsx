import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Button, LinkButton } from '../../components/Button'
import { Input } from '../../components/Input'
import { Notice } from '../../components/Notice'
import { Actions, Panel, Stack } from '../../components/Panel'
import { PageHeader } from '../../components/PageHeader'
import { QueryState } from '../../components/QueryState'
import { useToast } from '../../contexts/ToastContext'
import { keys, useUser } from '../../hooks/queries'
import { errorMessage } from '../../hooks/useErrorMessage'
import { api } from '../../services/api'
import { roleLabel } from '../../utils/format'

export function UserEditPage() {
  const id = Number(useParams().id)
  const query = useUser(id)
  const navigate = useNavigate()
  const toast = useToast()
  const queryClient = useQueryClient()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const member = query.data
  useEffect(() => {
    if (member) setEmail(member.email)
  }, [member])

  const save = useMutation({
    mutationFn: () => api.updateCredentials(id, email, password),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: keys.users })
      await queryClient.invalidateQueries({ queryKey: keys.user(id) })
      toast.success('Acesso atualizado.')
      navigate('/usuarios')
    },
    onError: (e) => setError(errorMessage(e)),
  })

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    setError('')
    save.mutate()
  }

  return (
    <>
      <PageHeader
        title="Editar acesso"
        subtitle="Atualize o e-mail ou defina uma nova senha para esta conta."
      />
      <QueryState query={query}>
        {member && (
          <Panel title={`${member.name} · ${roleLabel(member.role)}`}>
            <form onSubmit={onSubmit}>
              <Stack $gap={4}>
                {error && <Notice tone="danger">{error}</Notice>}
                <Input
                  label="E-mail"
                  type="email"
                  required
                  maxLength={180}
                  autoComplete="off"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                  label="Nova senha"
                  type="password"
                  minLength={12}
                  autoComplete="new-password"
                  placeholder="Deixe em branco para manter a senha atual"
                  hint="A senha atual não pode ser visualizada. Informe uma nova senha com pelo menos 12 caracteres para redefini-la."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Actions>
                  <Button type="submit" loading={save.isPending}>
                    Salvar alterações
                  </Button>
                  <LinkButton to="/usuarios" variant="secondary">
                    Cancelar
                  </LinkButton>
                </Actions>
              </Stack>
            </form>
          </Panel>
        )}
      </QueryState>
    </>
  )
}
