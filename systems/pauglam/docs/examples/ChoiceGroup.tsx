import { useState } from 'react'
import { ChoiceGroup } from '@pauglam/ui'

/** Mode de livraison */
export function Radio() {
  const [mode, setMode] = useState('relais')
  return (
    <ChoiceGroup
      type="radio"
      title="Mode de livraison"
      value={mode}
      onChange={setMode}
      options={[
        { value: 'relais', label: 'Mondial Relay, point relais', price: 5.9 },
        { value: 'domicile', label: 'Colissimo, à domicile', price: 8 },
        { value: 'retrait', label: 'Retrait à Caudry', price: 0 },
      ]}
      className="max-w-[425px]"
    />
  )
}

/** Parfums, avec erreur */
export function Checkboxes() {
  const [scents, setScents] = useState<string[]>([])
  return (
    <ChoiceGroup
      type="checkbox"
      title="Parfums"
      value={scents}
      onChange={setScents}
      error={scents.length === 0 ? 'Sélectionnez au moins un parfum' : undefined}
      options={['Rose', 'Lavande', 'Agrumes', 'Argile verte'].map((name) => ({ value: name, label: name }))}
      className="max-w-[425px]"
    />
  )
}
