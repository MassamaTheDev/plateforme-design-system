import { useState } from 'react'
import { cx } from '../cx'
import { Button, type ButtonProps } from '../atoms/Button'
import { Field } from './Field'

export type PromoCodeProps = {
  /** Reçoit le code saisi. */
  onApply: (code: string) => void
  /** Code accepté : le bouton disparaît et le champ passe en vert d'eau. */
  applied?: boolean
  /** Message sous le champ après acceptation. */
  message?: string
  /** Message d'erreur. */
  error?: string
  /** Code prérempli. */
  defaultValue?: string
  /** Style du bouton « Appliquer ». */
  buttonVariant?: ButtonProps['variant']
  className?: string
}

/** Saisie d'un code promo. */
export function PromoCode({ onApply, applied, message, error, defaultValue = '', buttonVariant = 'primary', className }: PromoCodeProps) {
  const [code, setCode] = useState(defaultValue)
  return (
    <form
      className={cx('w-full', className)}
      onSubmit={(event) => {
        event.preventDefault()
        if (code.trim()) onApply(code.trim())
      }}
    >
      <div className="flex items-start gap-sm">
        <Field
          label="Code promo"
          leadingIcon="ticket"
          autoComplete="off"
          autoCapitalize="characters"
          value={code}
          readOnly={applied}
          success={applied}
          error={error}
          onChange={(event) => setCode(event.target.value)}
        />
        {!applied && (
          <Button type="submit" size="xs" variant={buttonVariant} className="mt-[11px] shrink-0">
            Appliquer
          </Button>
        )}
      </div>
      {applied && message && (
        <p role="status" className="type-small mt-xs">
          {message}
        </p>
      )}
    </form>
  )
}
