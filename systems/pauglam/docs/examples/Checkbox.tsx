import { Checkbox } from '@pauglam/ui'

/** États */
export function States() {
  return (
    <>
      <Checkbox label="Rose" defaultChecked />
      <Checkbox label="Lavande" />
      <Checkbox label="J'accepte les conditions" error />
      <Checkbox label="Épuisé" disabled />
      <Checkbox label="Inclus" disabled defaultChecked />
    </>
  )
}
