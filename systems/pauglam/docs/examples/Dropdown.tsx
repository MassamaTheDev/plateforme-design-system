import { useState } from 'react'
import { Dropdown } from '@pauglam/ui'

/** Choix simple */
export function Single() {
  const [country, setCountry] = useState('France')
  return (
    <div className="min-h-72 w-full max-w-[360px]">
      <Dropdown label="Pays" options={['France', 'Espagne', 'Belgique', 'Suisse']} value={country} onChange={setCountry} />
    </div>
  )
}

/** Choix multiple avec recherche */
export function Multiple() {
  const [scents, setScents] = useState(['Rose', 'Karité', 'Coco'])
  return (
    <div className="min-h-80 w-full max-w-[360px]">
      <Dropdown
        multiple
        searchable
        label="Parfums"
        placeholder="Choisir des parfums"
        options={['Rose', 'Karité', 'Lavande', 'Argile verte', 'Coco', 'Mûre']}
        value={scents}
        onChange={setScents}
      />
    </div>
  )
}

/** Erreur et inactif */
export function States() {
  return (
    <>
      <Dropdown label="Pays" options={['France']} value="" onChange={() => {}} error="Choisissez un pays" className="max-w-[300px]" />
      <Dropdown label="Pays" options={['France']} value="France" onChange={() => {}} disabled className="max-w-[300px]" />
    </>
  )
}
