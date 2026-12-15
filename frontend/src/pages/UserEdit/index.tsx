import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Mail, KeyRound } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Avatar } from '../../components/Avatar'
import { Button, LinkButton } from '../../components/Button'
import { Input } from '../../components/Input'
import { Notice } from '../../components/Notice'
import { Actions, Panel, Stack } from '../../components/Panel'
import { PageHeader } from '../../components/PageHeader'
import { Pill } from '../../components/Pill'
import { QueryState } from '../../components/QueryState'
import { FormSkeleton } from '../../components/Skeleton'
import { useToast } from '../../contexts/ToastContext'
import { keys, useUser } from '../../hooks/queries'
import { errorMessage } from '../../hooks/useErrorMessage'
import { api } from '../../services/api'
import { roleLabel } from '../../utils/format'
import { Narrow, Who } from './styles'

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
        breadcrumb={[
          { label: 'Usuários e permissões', to: '/usuarios' },
          { label: member?.name ?? '…' },
        ]}
      />
      <Narrow>
        <QueryState query={query} skeleton={<FormSkeleton />}>
          {member && (
            <Panel title="Credenciais da conta">
              <form onSubmit={onSubmit}>
                <Stack $gap={5}>
                  <Who>
                    <Avatar name={member.name} size={48} />
                    <div>
                      <b>{member.name}</b>
                      <div>
                        <Pill tone="success" dot>
                          {roleLabel(member.role)}
                        </Pill>
                      </div>
                    </div>
                  </Who>
                  {error && <Notice tone="danger">{error}</Notice>}
                  <Input
                    label="E-mail"
                    type="email"
                    required
                    maxLength={180}
                    autoComplete="off"
                    leading={<Mail aria-hidden="true" />}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Input
                    label="Nova senha"
                    type="password"
                    minLength={12}
                    autoComplete="new-password"
                    placeholder="Deixe em branco para manter a senha atual"
                    leading={<KeyRound aria-hidden="true" />}
                    hint="A senha atual não pode ser visualizada. Informe uma nova senha com pelo menos 12 caracteres para redefini-la."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <Actions $end>
                    <LinkButton to="/usuarios" intent="cancel">
                      Cancelar
                    </LinkButton>
                    <Button type="submit" intent="save" loading={save.isPending}>
                      Salvar alterações
                    </Button>
                  </Actions>
                </Stack>
              </form>
            </Panel>
          )}
        </QueryState>
      </Narrow>
    </>
  )
}
