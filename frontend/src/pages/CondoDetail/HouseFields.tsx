import { FormRow } from '../../components/Panel'
import { Input } from '../../components/Input'
import type { HousePayload } from '../../types/api'

export const emptyHouse: HousePayload = {
  block: '',
  number: '',
  lat: '',
  lng: '',
  reference: '',
}

interface HouseFieldsProps {
  value: HousePayload
  onChange: (next: HousePayload) => void
  /** Rótulos de latitude/longitude (cadastro usa "da entrada"). */
  coordSuffix?: string
}

/** Campos compartilhados pelo cadastro e pela edição de residência. */
export function HouseFields({ value, onChange, coordSuffix = '' }: HouseFieldsProps) {
  const set = (field: keyof HousePayload) => (e: React.ChangeEvent<HTMLInputElement>) =>
    onChange({ ...value, [field]: e.target.value })

  return (
    <>
      <FormRow>
        <Input
          label="Quadra"
          required
          maxLength={30}
          placeholder="A"
          value={value.block}
          onChange={set('block')}
        />
        <Input
          label="Casa / lote"
          required
          maxLength={30}
          placeholder="01"
          value={value.number}
          onChange={set('number')}
        />
      </FormRow>
      <FormRow>
        <Input
          label={`Latitude${coordSuffix}`}
          required
          type="number"
          step="any"
          min={-90}
          max={90}
          value={value.lat}
          onChange={set('lat')}
        />
        <Input
          label={`Longitude${coordSuffix}`}
          required
          type="number"
          step="any"
          min={-180}
          max={180}
          value={value.lng}
          onChange={set('lng')}
        />
      </FormRow>
      <Input
        label="Ponto de referência"
        maxLength={255}
        placeholder="Após a praça, à direita"
        value={value.reference}
        onChange={set('reference')}
      />
    </>
  )
}
