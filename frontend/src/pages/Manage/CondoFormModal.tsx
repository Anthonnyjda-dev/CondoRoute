import { useState, type FormEvent } from 'react'
import { Button } from '../../components/Button'
import { Input } from '../../components/Input'
import { Modal } from '../../components/Modal'
import { Notice } from '../../components/Notice'
import { Stack } from '../../components/Panel'
import { Building2 } from 'lucide-react'

interface CondoFormModalProps {
  loading: boolean
  error: string
  onSubmit: (name: string) => void
  onClose: () => void
}

/** Cadastro de condomínio (somente superadmin; o backend também confere). */
export function CondoFormModal({ loading, error, onSubmit, onClose }: CondoFormModalProps) {
  const [name, setName] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit(name)
  }

  return (
    <Modal
      open
      title="Novo condomínio"
      onClose={onClose}
      width={460}
      footer={
        <>
          <Button intent="cancel" onClick={onClose} disabled={loading}>
            Cancelar
          </Button>
          <Button type="submit" form="condo-form" intent="create" loading={loading}>
            Cadastrar condomínio
          </Button>
        </>
      }
    >
      <form id="condo-form" onSubmit={submit}>
        <Stack $gap={4}>
          {error && <Notice tone="danger">{error}</Notice>}
          <Input
            label="Nome do novo condomínio"
            required
            autoFocus
            minLength={3}
            maxLength={150}
            placeholder="Nome oficial do condomínio"
            leading={<Building2 aria-hidden="true" />}
            hint="Entre 3 e 150 caracteres. Depois do cadastro, adicione portarias e residências."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Stack>
      </form>
    </Modal>
  )
}
