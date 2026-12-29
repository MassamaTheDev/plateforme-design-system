import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'
import { FieldShell, inputClasses, type FieldLook } from './FieldShell'

export type FieldProps = FieldLook &
  Omit<ComponentPropsWithRef<'input'>, 'className'> & {
    /** Élément après la saisie : unité, bouton, icône. */
    trailing?: ReactNode
  }

/** Champ de texte sur une ligne. Accepte tous les attributs d'un <input>. */
export function Field({ label, error, success, disabled, leadingIcon, trailing, className, id, placeholder = ' ', ...rest }: FieldProps) {
  // useId crée un identifiant unique, pour relier l'intitulé et le champ.
  const autoId = useId()
  const fieldId = id ?? autoId
  return (
    <FieldShell {...{ label, error, success, disabled, leadingIcon, trailing, className }} id={fieldId}>
      <input
        id={fieldId}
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

/** Unité affichée à droite d'un champ (€, g, ml). */
export function InputUnit({ children }: { children: ReactNode }) {
  return <span className="type-body">{children}</span>
}
