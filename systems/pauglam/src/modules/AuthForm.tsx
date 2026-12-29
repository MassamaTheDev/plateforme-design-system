import type { FormEvent } from 'react'
import { Button } from '../atoms/Button'
import { Checkbox } from '../atoms/Checkbox'
import { TextLink } from '../atoms/TextLink'
import { Field } from '../blocs/Field'
import { PasswordField } from '../blocs/PasswordField'
import { SectionTitle } from '../blocs/SectionTitle'

const files = import.meta.glob<string>('../assets/social/*.webp', { eager: true, query: '?url', import: 'default' })

export type SocialProvider = 'apple' | 'google' | 'facebook'

const providers: { id: SocialProvider; name: string }[] = [
  { id: 'apple', name: 'Apple' },
  { id: 'google', name: 'Google' },
  { id: 'facebook', name: 'Facebook' },
]

export type AuthValues = { firstName?: string; email: string; password: string; remember?: string }

export type AuthFormProps = {
  /** login : connexion. signup : création de compte. */
  mode?: 'login' | 'signup'
  /** Reçoit les valeurs du formulaire. */
  onSubmit: (values: AuthValues) => void
  /** Passe de la connexion à l'inscription, et inversement. */
  onSwitchMode: () => void
  /** Reçoit le service choisi : apple, google ou facebook. */
  onSocial: (provider: SocialProvider) => void
  /** Page « Mot de passe oublié ». */
  forgotHref?: string
  /** Messages d'erreur par champ. */
  errors?: Partial<Record<'firstName' | 'email' | 'password', string>>
  /** Envoi en cours : le bouton affiche une attente. */
  loading?: boolean
}

/** Connexion et création de compte. */
export function AuthForm({ mode = 'login', onSubmit, onSwitchMode, onSocial, forgotHref = '/mot-de-passe-oublie', errors = {}, loading }: AuthFormProps) {
  const login = mode === 'login'
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit(Object.fromEntries(new FormData(event.currentTarget)) as AuthValues)
  }
  return (
    <form noValidate onSubmit={submit} className="flex w-full max-w-[560px] flex-col gap-md rounded-lg border border-default bg-surface p-panel">
      <SectionTitle
        title={login ? 'Connexion' : 'Créer un compte'}
        subtitle={login ? 'Retrouvez vos commandes, vos favoris et vos adresses.' : 'Suivez vos commandes et retrouvez vos favoris.'}
      />
      {!login && <Field label="Prénom" name="firstName" autoComplete="given-name" error={errors.firstName} />}
      <Field label="E-mail" name="email" type="email" autoComplete="email" error={errors.email} />
      <PasswordField
        // La clé recrée le champ quand on change de mode : le mot de passe saisi n'est pas conservé.
        key={mode}
        name="password"
        autoComplete={login ? 'current-password' : 'new-password'}
        helper={login ? 'Saisissez le mot de passe de votre compte.' : 'Au moins 8 caractères, dont un chiffre.'}
        showStrength={!login}
        error={errors.password}
      />
      {login && (
        <div className="flex flex-wrap items-center justify-between gap-sm">
          <Checkbox name="remember" label="Se souvenir de moi" />
          <TextLink href={forgotHref}>Mot de passe oublié ?</TextLink>
        </div>
      )}
      <Button type="submit" fullWidth loading={loading}>
        {login ? 'Se connecter' : "S'inscrire"}
      </Button>

      <p className="type-body flex items-center gap-sm before:h-px before:flex-1 before:bg-pink-light after:h-px after:flex-1 after:bg-pink-light">
        {login ? 'Ou connectez-vous avec' : 'Ou inscrivez-vous avec'}
      </p>
      <div className="flex flex-wrap justify-center gap-sm desktop:gap-lg">
        {providers.map(({ id, name }) => (
          <button
            key={id}
            type="button"
            onClick={() => onSocial(id)}
            className="type-small inline-flex min-h-12 items-center gap-[6px] rounded-sm border border-teal-mint bg-cream-soft px-3 transition-colors hover:bg-teal-mint"
          >
            <img src={files[`../assets/social/${id}.webp`]} alt="" className="size-6 object-contain" />
            {name}
          </button>
        ))}
      </div>
      <p className="type-small text-center">
        En continuant, vous acceptez les conditions d'utilisation et confirmez avoir lu notre politique de confidentialité.
      </p>

      <div className="flex items-center justify-between gap-md border-t border-default pt-md">
        <p className="type-strong">{login ? 'Pas encore de compte ?' : 'Déjà un compte ?'}</p>
        <Button variant="secondary" onClick={onSwitchMode}>
          {login ? "S'inscrire" : 'Se connecter'}
        </Button>
      </div>
    </form>
  )
}
