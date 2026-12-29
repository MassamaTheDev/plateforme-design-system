import type { FormEvent } from 'react'
import { Button } from '../atoms/Button'
import { Mascot } from '../atoms/Mascot'
import { Field } from '../blocs/Field'
import { TextArea } from '../blocs/TextArea'

export type ContactValues = { firstName: string; email: string; message: string }

export type ContactFormProps = {
  /** Reçoit prénom, e-mail et message. */
  onSubmit: (values: ContactValues) => void
  /** Erreurs par champ, calculées par l'application après l'envoi. */
  errors?: Partial<ContactValues>
  /** Envoi en cours. */
  loading?: boolean
  /** Message envoyé : remplace les champs par une confirmation. */
  sent?: boolean
  /** Clic sur « Envoyer un autre message ». */
  onReset?: () => void
  /** Titre. */
  title?: string
}

/** Formulaire de contact. */
export function ContactForm({ onSubmit, errors = {}, loading, sent, onReset, title = 'Écrivez-nous' }: ContactFormProps) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit(Object.fromEntries(new FormData(event.currentTarget)) as ContactValues)
  }
  const frame = 'flex w-full max-w-[560px] flex-col gap-lg rounded-xl border border-neutral-200 bg-surface p-md desktop:p-xl'

  if (sent) {
    return (
      <section className={frame}>
        <h2 className="type-h3">{title}</h2>
        <div role="status" className="flex items-center gap-md rounded-lg bg-pink-light p-lg">
          <Mascot expression="bisou" size={64} />
          <p className="type-strong">Message envoyé. Nous vous répondons sous 48 h.</p>
        </div>
        {onReset && (
          <Button variant="secondary" fullWidth onClick={onReset}>
            Envoyer un autre message
          </Button>
        )}
      </section>
    )
  }
  return (
    <form noValidate onSubmit={submit} className={frame}>
      <h2 className="type-h3">{title}</h2>
      {Object.values(errors).some(Boolean) && (
        <div role="alert" className="flex items-center gap-sm rounded-md bg-pink-100 p-md">
          <Mascot expression="genee" size={44} />
          <p className="type-strong">Certains champs sont à corriger avant l'envoi.</p>
        </div>
      )}
      <div className="flex flex-col gap-md">
        <Field label="Prénom" name="firstName" autoComplete="given-name" error={errors.firstName} />
        <Field label="Adresse e-mail" name="email" type="email" autoComplete="email" placeholder="camille@exemple.fr" leadingIcon="email" error={errors.email} />
        <TextArea label="Message" name="message" placeholder="Décrivez votre demande" maxLength={300} error={errors.message} />
      </div>
      <Button type="submit" fullWidth loading={loading}>
        Envoyer le message
      </Button>
    </form>
  )
}
