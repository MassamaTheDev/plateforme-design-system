import type { FormEvent } from 'react'
import { cx } from '../cx'
import { Button } from '../atoms/Button'
import { Icon } from '../atoms/Icon'
import { Mascot } from '../atoms/Mascot'
import { Field } from '../blocs/Field'

export type NewsletterProps = {
  /** Titre. */
  title: string
  /** Texte principal. */
  text: string
  /** Reçoit l'adresse e-mail saisie. */
  onSubscribe: (email: string) => void
  /** Message d'erreur sous le champ. */
  error?: string
  /** Remplace le formulaire par ce message. */
  confirmation?: string
  /** band : bandeau pleine largeur. card : carte avec mascotte. */
  layout?: 'band' | 'card'
  /** Affiche une croix sur la carte. */
  onClose?: () => void
}

/** Inscription à la newsletter. */
export function Newsletter({ title, text, onSubscribe, error, confirmation, layout = 'band', onClose }: NewsletterProps) {
  const card = layout === 'card'
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubscribe(String(new FormData(event.currentTarget).get('email')).trim())
  }
  const form = confirmation ? (
    <div role="status" className="flex flex-1 items-center gap-sm">
      <Mascot expression="bisou" size={card ? 100 : 56} />
      <p className="type-h3">{confirmation}</p>
    </div>
  ) : (
    // noValidate : le message d'erreur vient de l'application, pas du navigateur.
    <form noValidate onSubmit={submit} className={cx('flex flex-1 flex-col gap-sm', !card && 'desktop:flex-row desktop:items-start')}>
      <Field label="Adresse e-mail" name="email" type="email" autoComplete="email" placeholder="camille@exemple.fr" leadingIcon="email" error={error} />
      <Button type="submit" variant="mono" className={cx(!card && 'desktop:mt-xs')}>
        S'abonner
      </Button>
    </form>
  )

  if (card) {
    return (
      <section className="relative flex w-full max-w-[560px] flex-col gap-lg rounded-xl border border-neutral-200 bg-surface p-md desktop:p-xl">
        {onClose && (
          <button type="button" aria-label="Fermer" onClick={onClose} className="absolute top-0 right-0 z-10 rounded-full p-3">
            <Icon name="close" />
          </button>
        )}
        <div className="flex items-center gap-md desktop:gap-lg">
          {!confirmation && <Mascot expression={error ? 'enervee' : 'cool'} size={152} className="w-24 shrink-0 desktop:w-[152px]" />}
          <div className="flex flex-col gap-sm">
            <h2 className="type-h3">{title}</h2>
            {!confirmation && <p className="type-body">{text}</p>}
          </div>
        </div>
        {form}
      </section>
    )
  }
  return (
    <section className="flex flex-col gap-lg rounded-xl bg-accent p-lg desktop:flex-row desktop:items-center desktop:gap-2xl desktop:p-2xl">
      <div className="flex flex-1 flex-col gap-sm">
        <h2 className="type-h2">{title}</h2>
        <p className="type-body">{text}</p>
      </div>
      {form}
    </section>
  )
}
