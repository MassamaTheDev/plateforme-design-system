import { cx } from '../cx'
import { Icon } from './Icon'

export type QuantityInputProps = {
  /** Quantité actuelle. */
  value: number
  /** Reçoit la nouvelle quantité. */
  onChange: (value: number) => void
  /** Quantité minimale. */
  min?: number
  /** Quantité maximale. */
  max?: number
  /** Nom du produit, pour un intitulé précis à la lecture d'écran. */
  productName?: string
  className?: string
}

const round = 'inline-flex size-11 items-center justify-center rounded-full bg-page transition-colors enabled:hover:bg-pink-light disabled:opacity-40'

/** Sélecteur de quantité. Le bouton qui atteint sa borne s'éteint. */
export function QuantityInput({ value, onChange, min = 0, max = 99, productName, className }: QuantityInputProps) {
  return (
    <div
      role="group"
      aria-label={productName ? `Quantité : ${productName}` : 'Quantité'}
      className={cx('inline-flex items-center rounded-full border border-default bg-surface p-[3px]', className)}
    >
      <button type="button" className={round} aria-label="Retirer un article" disabled={value <= min} onClick={() => onChange(value - 1)}>
        <Icon name="minus" />
      </button>
      <span className="type-strong w-11 text-center" aria-live="polite">
        {value}
      </span>
      <button type="button" className={round} aria-label="Ajouter un article" disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Icon name="plus" />
      </button>
    </div>
  )
}
