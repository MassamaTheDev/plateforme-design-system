import { useId, useState, type ComponentPropsWithRef } from 'react'
import { Icon } from '../atoms/Icon'
import { FieldShell, inputClasses, type FieldLook } from './FieldShell'

const defaultCountries = [
  { code: 'FR', name: 'France', prefix: '+33' },
  { code: 'BE', name: 'Belgique', prefix: '+32' },
  { code: 'CH', name: 'Suisse', prefix: '+41' },
  { code: 'LU', name: 'Luxembourg', prefix: '+352' },
]

export type PhoneFieldProps = Omit<FieldLook, 'leadingIcon' | 'label'> &
  Omit<ComponentPropsWithRef<'input'>, 'className' | 'type'> & {
    /** Intitulé. */
    label?: string
    /** Pays proposés dans l'indicatif. */
    countries?: { code: string; name: string; prefix: string }[]
    /** Nom du champ d'indicatif envoyé avec le formulaire. */
    prefixName?: string
  }

/** Numéro de téléphone avec indicatif. L'indicatif est un <select> natif posé sous le texte visible. */
export function PhoneField({
  label = 'Téléphone', error, success, disabled, className, id, countries = defaultCountries, prefixName = 'indicatif', placeholder = ' ', ...rest
}: PhoneFieldProps) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const [code, setCode] = useState(countries[0].code)
  const country = countries.find((c) => c.code === code) ?? countries[0]
  return (
    <FieldShell
      {...{ label, error, success, disabled, className }}
      id={fieldId}
      leadingWidth={96}
      leading={
        <span className="relative flex w-24 shrink-0 items-center gap-xs border-r border-default has-focus-visible:outline-2 has-focus-visible:outline-night-blue">
          <span aria-hidden className="type-strong">{country.code}</span>
          <span aria-hidden className="type-body">{country.prefix}</span>
          <Icon name="chevron-down" size={16} />
          <select
            aria-label="Indicatif du pays"
            name={prefixName}
            disabled={disabled}
            value={code}
            onChange={(event) => setCode(event.target.value)}
            className="absolute inset-0 cursor-pointer opacity-0"
          >
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name} ({c.prefix})
              </option>
            ))}
          </select>
        </span>
      }
    >
      <input
        id={fieldId}
        type="tel"
        autoComplete="tel-national"
        disabled={disabled}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        className={inputClasses}
        {...rest}
      />
    </FieldShell>
  )
}
