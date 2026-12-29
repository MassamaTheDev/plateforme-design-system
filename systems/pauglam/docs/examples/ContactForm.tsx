import { useState } from 'react'
import { ContactForm, type ContactValues } from '@pauglam/ui'

/** Validation et confirmation */
export function Default() {
  const [errors, setErrors] = useState<Partial<ContactValues>>({})
  const [sent, setSent] = useState(false)
  return (
    <ContactForm
      errors={errors}
      sent={sent}
      onReset={() => setSent(false)}
      onSubmit={({ firstName, email, message }) => {
        const next = {
          firstName: firstName ? undefined : 'Ce champ est obligatoire',
          email: email.includes('@') ? undefined : 'Saisissez une adresse e-mail valide',
          message: message ? undefined : 'Écrivez votre message',
        }
        setErrors(next)
        setSent(!Object.values(next).some(Boolean))
      }}
    />
  )
}
