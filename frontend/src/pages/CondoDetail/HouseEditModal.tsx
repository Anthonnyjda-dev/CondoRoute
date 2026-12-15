import { useState, type FormEvent } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Button } from '../../components/Button'
import { Modal } from '../../components/Modal'
import { Notice } from '../../components/Notice'
import { Actions, Stack } from '../../components/Panel'
import { useToast } from '../../contexts/ToastContext'
import { keys } from '../../hooks/queries'
import { errorMessage } from '../../hooks/useErrorMessage'
import { api } from '../../services/api'
import type { House, HousePayload } from '../../types/api'
import { HouseFields } from './HouseFields'

interface HouseEditModalProps {
  house: House
  condoId: number
  onClose: () => void
}

export function HouseEditModal({ house, condoId, onClose }: HouseEditModalProps) {
  const toast = useToast()
  const queryClient = useQueryClient()
  const [value, setValue] = useState<HousePayload>({
    block: house.block,
    number: house.number,
    lat: String(house.lat),
    lng: String(house.lng),
    reference: house.reference,
  })
  const [error, setError] = useState('')

  const save = useMutation({
    mutationFn: () => api.updateHouse(house.id, value),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: keys.condo(condoId) })
      toast.success('Residência atualizada.')
      onClose()
    },
    onError: (e) => setError(errorMessage(e)),
  })

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    setError('')
    save.mutate()
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={`Editar Quadra ${house.block} · Casa ${house.number}`}
      width={520}
    >
      <form onSubmit={onSubmit}>
        <Stack $gap={4}>
          {error && <Notice tone="danger">{error}</Notice>}
          <HouseFields value={value} onChange={setValue} />
          <Actions>
            <Button variant="secondary" onClick={onClose} disabled={save.isPending}>
              Cancelar
            </Button>
            <Button type="submit" loading={save.isPending}>
              Salvar alterações
            </Button>
          </Actions>
        </Stack>
      </form>
    </Modal>
  )
}
