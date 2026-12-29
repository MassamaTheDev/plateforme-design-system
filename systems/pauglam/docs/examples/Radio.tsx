import { Radio } from '@pauglam/ui'

/** États */
export function States() {
  return (
    <>
      <Radio name="format" label="100 g" defaultChecked />
      <Radio name="format" label="250 g" />
      <Radio name="erreur" label="À choisir" error />
      <Radio name="off" label="Indisponible" disabled />
    </>
  )
}
