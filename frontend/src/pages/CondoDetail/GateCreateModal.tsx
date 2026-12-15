import { useState, type FormEvent } from 'react'
import { DoorOpen } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Button } from '../../components/Button'
import { Input } from '../../components/Input'
import { Modal } from '../../components/Modal'
import { Notice } from '../../components/Notice'
import { FormRow, Stack } from '../../components/Panel'
import { useToast } from '../../contexts/ToastContext'
import { keys } from '../../hooks/queries'
import { errorMessage } from '../../hooks/useErrorMessage'
import { api } from '../../services/api'
import type { GatePayload } from '../../types/api'

interface GateCreateModalProps {
  condoId: number
  onClose: () => void
}

export function GateCreateModal({ condoId, onClose }: GateCreateModalProps) {
  const toast = useToast()
  const queryClient = useQueryClient()
  const [value, setValue] = useState<GatePayload>({ name: '', lat: '', lng: '' })
  const [error, setError] = useState('')

  const create = useMutation({
    mutationFn: () => api.createGate(condoId, value),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: keys.condo(condoId) })
      await queryClient.invalidateQueries({ queryKey: keys.condos })
      await queryClient.invalidateQueries({ queryKey: keys.dashboard })
      toast.success('Portaria cadastrada.')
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
      title="Cadastrar portaria"
      onClose={onClose}
      width={500}
      footer={
        <>
          <Button intent="cancel" onClick={onClose} disabled={create.isPending}>
            Cancelar
          </Button>
          <Button type="submit" form="gate-create-form" intent="create" loading={create.isPending}>
            Cadastrar portaria
          </Button>
        </>
      }
    >
      <form id="gate-create-form" onSubmit={onSubmit}>
        <Stack $gap={4}>
          {error && <Notice tone="danger">{error}</Notice>}
          <Input
            label="Identificação da portaria"
            required
            autoFocus
            placeholder="Entrada principal"
            leading={<DoorOpen aria-hidden="true" />}
            value={value.name}
            onChange={(e) => setValue({ ...value, name: e.target.value })}
          />
          <FormRow>
            <Input
              label="Latitude"
              type="number"
              step="any"
              placeholder="-10.0000000"
              value={value.lat}
              onChange={(e) => setValue({ ...value, lat: e.target.value })}
            />
            <Input
              label="Longitude"
              type="number"
              step="any"
              placeholder="-37.0000000"
              value={value.lng}
              onChange={(e) => setValue({ ...value, lng: e.target.value })}
            />
          </FormRow>
          <Notice tone="info">
            As coordenadas são opcionais, mas devem ser informadas juntas. Com elas, o mapa do
            entregador traça a origem na portaria.
          </Notice>
        </Stack>
      </form>
    </Modal>
  )
}
