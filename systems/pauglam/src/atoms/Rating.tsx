import { cx } from '../cx'
import { Icon } from './Icon'

export type StarProps = {
  /** Remplissage de l'étoile. */
  fill?: 'empty' | 'half' | 'full'
}

/** Une étoile : contour Night Blue, remplissage Orange Soft. */
export function Star({ fill = 'empty' }: StarProps) {
  return (
    <span className="relative inline-flex size-5 shrink-0 text-primary" aria-hidden>
      {fill !== 'empty' && (
        <span className={cx('absolute inset-y-0 left-0 overflow-hidden text-orange-soft', fill === 'half' ? 'w-1/2' : 'w-full')}>
          <Icon name="star-fill" size={20} />
        </span>
      )}
      <Icon name="star" size={20} className="relative" />
    </span>
  )
}

export type RatingProps = {
  /** Note de 0 à 5, arrondie à la demi-étoile. */
  value: number
  /** Nombre d'avis, affiché entre parenthèses. */
  count?: number
  className?: string
}

/** Note en étoiles, en lecture seule. */
export function Rating({ value, count, className }: RatingProps) {
  const rounded = Math.round(Math.min(5, Math.max(0, value)) * 2) / 2
  const spoken = `Note : ${value.toLocaleString('fr-FR')} sur 5${count === undefined ? '' : `, ${count} avis`}`
  return (
    <span role="img" aria-label={spoken} className={cx('inline-flex items-center gap-sm', className)}>
      <span className="inline-flex gap-2xs">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} fill={rounded >= n ? 'full' : rounded === n - 0.5 ? 'half' : 'empty'} />
        ))}
      </span>
      {count !== undefined && <span className="type-small">({count})</span>}
    </span>
  )
}
