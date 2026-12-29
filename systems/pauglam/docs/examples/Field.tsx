import { Field, InputUnit } from '@pauglam/ui'

/** États */
export function States() {
  return (
    <>
      <Field label="Prénom" className="max-w-[340px]" />
      <Field label="Prénom" defaultValue="Camille" className="max-w-[340px]" />
      <Field label="E-mail" defaultValue="camille@" error="Saisissez une adresse e-mail valide" className="max-w-[340px]" />
      <Field label="Code postal" defaultValue="59540" success className="max-w-[340px]" />
      <Field label="Prénom" defaultValue="Camille" disabled className="max-w-[340px]" />
    </>
  )
}

/** Icône et unité */
export function Adornments() {
  return (
    <>
      <Field label="Adresse e-mail" type="email" leadingIcon="email" placeholder="camille@exemple.fr" className="max-w-[340px]" />
      <Field label="Prix" type="number" defaultValue={8} trailing={<InputUnit>€</InputUnit>} className="max-w-40" />
    </>
  )
}
