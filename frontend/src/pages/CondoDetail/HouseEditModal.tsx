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
      width={540}
      footer={
        <>
          <Button intent="cancel" onClick={onClose} disabled={save.isPending}>
            Cancelar
          </Button>
          <Button type="submit" form="house-edit-form" intent="save" loading={save.isPending}>
            Salvar alterações
          </Button>
        </>
      }
    >
      <form id="house-edit-form" onSubmit={onSubmit}>
        <Stack $gap={4}>
          {error && <Notice tone="danger">{error}</Notice>}
          {house.route_verified && (
            <Notice tone="info">
              O percurso desta residência está verificado. Alterar a coordenada remove a verificação.
            </Notice>
          )}
          <HouseFields value={value} onChange={setValue} />
        </Stack>
      </form>
    </Modal>
  )
}
