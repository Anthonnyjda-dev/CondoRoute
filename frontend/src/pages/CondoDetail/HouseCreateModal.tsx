import { useState, type FormEvent } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Button } from '../../components/Button'
import { Modal } from '../../components/Modal'
import { Notice } from '../../components/Notice'
import { Stack } from '../../components/Panel'
import { useToast } from '../../contexts/ToastContext'
import { keys } from '../../hooks/queries'
import { errorMessage } from '../../hooks/useErrorMessage'
import { api } from '../../services/api'
import type { HousePayload } from '../../types/api'
import { emptyHouse, HouseFields } from './HouseFields'

interface HouseCreateModalProps {
  condoId: number
  onClose: () => void
}

export function HouseCreateModal({ condoId, onClose }: HouseCreateModalProps) {
  const toast = useToast()
  const queryClient = useQueryClient()
  const [value, setValue] = useState<HousePayload>(emptyHouse)
  const [error, setError] = useState('')

  const create = useMutation({
    mutationFn: () => api.createHouse(condoId, value),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: keys.condo(condoId) })
      await queryClient.invalidateQueries({ queryKey: keys.condos })
      await queryClient.invalidateQueries({ queryKey: keys.dashboard })
      toast.success('Residência cadastrada.')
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
      title="Cadastrar residência"
      onClose={onClose}
      width={540}
      footer={
        <>
          <Button intent="cancel" onClick={onClose} disabled={create.isPending}>
            Cancelar
          </Button>
          <Button type="submit" form="house-create-form" intent="create" loading={create.isPending}>
            Cadastrar residência
          </Button>
        </>
      }
    >
      <form id="house-create-form" onSubmit={onSubmit}>
        <Stack $gap={4}>
          {error && <Notice tone="danger">{error}</Notice>}
          <HouseFields value={value} onChange={setValue} coordSuffix=" da entrada" />
        </Stack>
      </form>
    </Modal>
  )
}
