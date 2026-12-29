import { PhoneField } from '@pauglam/ui'

/** Vide et rempli */
export function Default() {
  return (
    <>
      <PhoneField className="max-w-[425px]" />
      <PhoneField defaultValue="6 12 34 56 78" className="max-w-[425px]" />
      <PhoneField defaultValue="6 12" error="Le numéro est incomplet" className="max-w-[425px]" />
    </>
  )
}
