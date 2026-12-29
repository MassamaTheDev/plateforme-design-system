import { TextArea } from '@pauglam/ui'

/** Avec compteur */
export function Counter() {
  return (
    <>
      <TextArea label="Message" placeholder="Décrivez votre demande" maxLength={300} className="max-w-[425px]" />
      <TextArea label="Message court" defaultValue="Bonjour, je souhaite un coffret" maxLength={20} className="max-w-[425px]" />
    </>
  )
}
