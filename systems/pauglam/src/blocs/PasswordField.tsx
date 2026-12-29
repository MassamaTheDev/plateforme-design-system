import { useState } from 'react'
import { cx } from '../cx'
import { Icon } from '../atoms/Icon'
import { Field, type FieldProps } from './Field'

export type PasswordFieldProps = Omit<FieldProps, 'type' | 'trailing' | 'leadingIcon' | 'label'> & {
  /** Intitulé. */
  label?: string
  /** Aide sous le champ. */
  helper?: string
  /** Affiche la jauge de robustesse pendant la saisie. À réserver à la création de compte. */
  showStrength?: boolean
}

const levels = [
  { label: 'Faible', bars: 1, color: 'bg-error' },
  { label: 'Moyen', bars: 2, color: 'bg-orange-soft' },
  { label: 'Robuste', bars: 4, color: 'bg-success' },
]

/** Estime la robustesse : longueur, chiffre, puis majuscule ou caractère spécial. */
export function passwordStrength(password: string): 0 | 1 | 2 {
  // shortcut: règle simple, passer à une librairie comme zxcvbn si la sécurité du compte l'exige.
  if (password.length < 8 || !/\d/.test(password)) return 0
  return password.length >= 10 && /[A-Z]|[^\w]/.test(password) ? 2 : 1
}

/** Mot de passe, avec bouton pour l'afficher et jauge de robustesse. */
export function PasswordField({ label = 'Mot de passe', helper, showStrength, onChange, className, ...rest }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)
  const [typed, setTyped] = useState(String(rest.defaultValue ?? ''))
  const value = rest.value === undefined ? typed : String(rest.value)
  const level = levels[passwordStrength(value)]
  return (
    <div className={cx('w-full', className)}>
      <Field
        label={label}
        type={visible ? 'text' : 'password'}
        leadingIcon="lock"
        autoComplete="current-password"
        onChange={(event) => {
          setTyped(event.target.value)
          onChange?.(event)
        }}
        trailing={
          <button
            type="button"
            aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
            className="-m-[10px] rounded-full p-[10px]"
            onClick={() => setVisible(!visible)}
          >
            <Icon name={visible ? 'eye-off' : 'eye'} />
          </button>
        }
        {...rest}
      />
      {showStrength && value ? (
        <div className="mt-xs flex items-center gap-sm">
          <div aria-hidden className="flex gap-xs">
            {[1, 2, 3, 4].map((bar) => (
              <span key={bar} className={cx('h-1 w-14 rounded-full', bar <= level.bars ? level.color : 'bg-neutral-200')} />
            ))}
          </div>
          <span className="type-small" role="status">
            <span className="sr-only">Robustesse : </span>
            {level.label}
          </span>
        </div>
      ) : (
        helper && !rest.error && <p className="type-small mt-xs">{helper}</p>
      )}
    </div>
  )
}
