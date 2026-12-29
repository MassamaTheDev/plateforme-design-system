import type { ComponentPropsWithRef } from 'react'
import { cx } from '../cx'
import { Icon } from './Icon'

export type FavoriteButtonProps = Omit<ComponentPropsWithRef<'button'>, 'children'> & {
  /** Le produit est-il dans les favoris ? */
  active: boolean
  /** « on-image » : ombre légère sur une photo. « inline » : contour, sur un fond uni. */
  placement?: 'on-image' | 'inline'
  /** Nom du produit, pour un intitulé précis à la lecture d'écran. */
  productName?: string
}

/** Cœur pour ajouter ou retirer un favori. */
export function FavoriteButton({ active, placement = 'on-image', productName, className, ...rest }: FavoriteButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={productName ? `Favori : ${productName}` : 'Favori'}
      className={cx(
        'inline-flex size-10 items-center justify-center rounded-full bg-surface text-primary transition-colors hover:bg-pink-light',
        placement === 'on-image' ? 'shadow-sm' : 'border border-default',
        className,
      )}
      {...rest}
    >
      <Icon name={active ? 'heart-fill' : 'heart'} />
    </button>
  )
}
