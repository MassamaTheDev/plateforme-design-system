import { useId } from 'react'
import { cx } from '../cx'
import { Checkbox } from '../atoms/Checkbox'
import { formatPrice } from '../atoms/Price'
import { Radio } from '../atoms/Radio'

export type Choice = {
  value: string
  label: string
  /** Prix en euros. 0 s'affiche « Gratuit ». */
  price?: number
}

type ChoiceGroupBase = {
  /** Question ou titre du groupe. */
  title: string
  /** Choix proposés, avec un prix facultatif. */
  options: Choice[]
  /** Message d'erreur sous le groupe. */
  error?: string
  className?: string
}

export type ChoiceGroupProps = ChoiceGroupBase &
  (
    | {
        /** radio : un seul choix, en cartes. checkbox : plusieurs choix. */
        type: 'radio'
        /** Choix actuel : un texte, ou une liste si plusieurs choix sont possibles. */
        value: string
        /** Reçoit le nouveau choix. */
        onChange: (value: string) => void
      }
    | {
        /** radio : un seul choix, en cartes. checkbox : plusieurs choix. */
        type: 'checkbox'
        /** Choix actuel : un texte, ou une liste si plusieurs choix sont possibles. */
        value: string[]
        /** Reçoit le nouveau choix. */
        onChange: (value: string[]) => void
      }
  )

/** Groupe de choix : mode de livraison (radio) ou filtres (checkbox). */
export function ChoiceGroup(props: ChoiceGroupProps) {
  const { title, options, error, className } = props
  const id = useId()
  return (
    <fieldset className={cx('w-full', className)} aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="type-strong mb-sm">{title}</legend>
      <div className="flex flex-col gap-sm">
        {options.map((option) =>
          props.type === 'radio' ? (
            <label
              key={option.value}
              className={cx(
                'flex min-h-[60px] items-center gap-sm rounded-md px-md transition-colors',
                props.value === option.value
                  ? 'border border-focus bg-pink-light ring-1 ring-pink-bubblegum'
                  : cx('border bg-surface hover:bg-pink-50', error ? 'border-error' : 'border-default'),
              )}
            >
              <Radio
                name={id}
                value={option.value}
                checked={props.value === option.value}
                onChange={() => props.onChange(option.value)}
                aria-labelledby={`${id}-${option.value}`}
              />
              <span id={`${id}-${option.value}`} className="type-body flex flex-1 items-center justify-between gap-sm">
                {option.label}
                {option.price !== undefined && (
                  <span className="type-strong whitespace-nowrap">{option.price === 0 ? 'Gratuit' : formatPrice(option.price)}</span>
                )}
              </span>
            </label>
          ) : (
            <Checkbox
              key={option.value}
              label={option.label}
              error={Boolean(error)}
              checked={props.value.includes(option.value)}
              onChange={(event) =>
                props.onChange(event.target.checked ? [...props.value, option.value] : props.value.filter((v) => v !== option.value))
              }
            />
          ),
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="type-small mt-sm text-error">
          {error}
        </p>
      )}
    </fieldset>
  )
}
