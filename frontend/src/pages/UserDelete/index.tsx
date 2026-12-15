import { useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { TriangleAlert } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Avatar } from '../../components/Avatar'
import { Button, LinkButton } from '../../components/Button'
import { Notice } from '../../components/Notice'
import { Actions, Panel, Stack } from '../../components/Panel'
import { PageHeader } from '../../components/PageHeader'
import { QueryState } from '../../components/QueryState'
import { FormSkeleton } from '../../components/Skeleton'
import { useToast } from '../../contexts/ToastContext'
import { keys, useUser } from '../../hooks/queries'
import { errorMessage } from '../../hooks/useErrorMessage'
import { api } from '../../services/api'
import { roleLabel } from '../../utils/format'
import { Narrow } from '../UserEdit/styles'
import { Confirm, Danger, Details } from './styles'

export function UserDeletePage() {
  const id = Number(useParams().id)
  const query = useUser(id)
  const navigate = useNavigate()
  const toast = useToast()
  const queryClient = useQueryClient()
  const [confirmed, setConfirmed] = useState(false)
  const [error, setError] = useState('')

  const remove = useMutation({
    mutationFn: () => api.deleteUser(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: keys.users })
      queryClient.removeQueries({ queryKey: keys.user(id) })
      toast.success('Usuário excluído.')
      navigate('/usuarios')
    },
    onError: (e) => setError(errorMessage(e)),
  })

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    setError('')
    remove.mutate()
  }

  const member = query.data

  return (
    <>
      <PageHeader
        title="Excluir usuário"
        subtitle="Confira a conta antes de confirmar a exclusão."
        breadcrumb={[
          { label: 'Usuários e permissões', to: '/usuarios' },
          { label: member?.name ?? '…' },
        ]}
      />
      <Narrow>
        <QueryState query={query} skeleton={<FormSkeleton fields={2} />}>
          {member && (
            <Panel title={member.name}>
              <form onSubmit={onSubmit}>
                <Stack $gap={5}>
                  <Details>
                    <div className="who">
                      <Avatar name={member.name} size={48} />
                      <div>
                        <b>{member.name}</b>
                        <span>{member.email}</span>
                      </div>
                    </div>
                    <div>
                      <dt>E-mail</dt>
                      <dd>{member.email}</dd>
                    </div>
                    <div>
                      <dt>Perfil</dt>
                      <dd>{roleLabel(member.role)}</dd>
                    </div>
                    <div>
                      <dt>Condomínio</dt>
                      <dd>{member.condo_name ?? 'Global'}</dd>
                    </div>
                  </Details>
                  <Danger>
                    <TriangleAlert aria-hidden="true" />
                    <p>
                      Esta ação exclui a conta definitivamente e impede novos acessos, inclusive pelas
                      sessões existentes. O histórico de auditoria, os cadastros do condomínio e os QR
                      Codes serão preservados.
                    </p>
                  </Danger>
                  {error && <Notice tone="danger">{error}</Notice>}
                  <Confirm>
                    <input
                      type="checkbox"
                      checked={confirmed}
                      onChange={(e) => setConfirmed(e.target.checked)}
                    />
                    <span>Sim, excluir a conta de {member.name} definitivamente</span>
                  </Confirm>
                  <Actions $end>
                    <LinkButton to="/usuarios" intent="cancel">
                      Cancelar
                    </LinkButton>
                    <Button
                      type="submit"
                      intent="delete"
                      solid
                      disabled={!confirmed}
                      loading={remove.isPending}
                    >
                      Excluir usuário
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
