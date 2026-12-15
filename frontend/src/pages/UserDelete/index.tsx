import { useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Button, LinkButton } from '../../components/Button'
import { Notice } from '../../components/Notice'
import { Actions, Panel, Stack } from '../../components/Panel'
import { PageHeader } from '../../components/PageHeader'
import { QueryState } from '../../components/QueryState'
import { useToast } from '../../contexts/ToastContext'
import { keys, useUser } from '../../hooks/queries'
import { errorMessage } from '../../hooks/useErrorMessage'
import { api } from '../../services/api'
import { roleLabel } from '../../utils/format'
import { Details, Confirm } from './styles'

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
      <PageHeader title="Excluir usuário" subtitle="Confira a conta antes de confirmar a exclusão." />
      <QueryState query={query}>
        {member && (
          <Panel title={member.name}>
            <form onSubmit={onSubmit}>
              <Stack $gap={4}>
                <Details>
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
                <Notice tone="warning">
                  Esta ação exclui a conta definitivamente e impede novos acessos, inclusive pelas
                  sessões existentes. O histórico de auditoria, os cadastros do condomínio e os QR
                  Codes serão preservados.
                </Notice>
                {error && <Notice tone="danger">{error}</Notice>}
                <Confirm>
                  <input
                    type="checkbox"
                    checked={confirmed}
                    onChange={(e) => setConfirmed(e.target.checked)}
                  />
                  <span>Sim, excluir a conta de {member.name} definitivamente</span>
                </Confirm>
                <Actions>
                  <Button
                    type="submit"
                    variant="dangerSolid"
                    disabled={!confirmed}
                    loading={remove.isPending}
                  >
                    Excluir usuário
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
