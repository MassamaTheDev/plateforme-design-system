import { useId, useState, type ComponentPropsWithRef } from 'react'
import { cx } from '../cx'
import { FieldShell, inputClasses, type FieldLook } from './FieldShell'

export type TextAreaProps = Omit<FieldLook, 'leadingIcon'> &
  Omit<ComponentPropsWithRef<'textarea'>, 'className' | 'maxLength'> & {
    /** Longueur conseillée. Le compteur passe au rouge au-delà, sans bloquer la saisie. */
    maxLength?: number
  }

/** Champ de texte sur plusieurs lignes, avec compteur. */
export function TextArea({ label, error, success, disabled, className, id, maxLength, placeholder = ' ', rows = 3, onChange, ...rest }: TextAreaProps) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const [typed, setTyped] = useState(String(rest.defaultValue ?? '').length)
  const length = rest.value === undefined ? typed : String(rest.value).length
  const tooLong = maxLength !== undefined && length > maxLength
  const message = error ?? (tooLong ? `Le message dépasse ${maxLength} caractères` : undefined)
  return (
    <FieldShell {...{ label, success, disabled, className }} error={message} id={fieldId}>
      <textarea
        id={fieldId}
        rows={rows}
        disabled={disabled}
        placeholder={placeholder}
        aria-invalid={message ? true : undefined}
        aria-describedby={message ? `${fieldId}-error` : undefined}
        className={cx(inputClasses, 'resize-y', maxLength !== undefined && 'mb-lg')}
        onChange={(event) => {
          setTyped(event.target.value.length)
          onChange?.(event)
        }}
        {...rest}
      />
      {maxLength !== undefined && (
        <span className={cx('type-note absolute right-[15px] bottom-[9px]', tooLong && 'text-error')}>
          {length} / {maxLength}
        </span>
      )}
    </FieldShell>
  )
}
