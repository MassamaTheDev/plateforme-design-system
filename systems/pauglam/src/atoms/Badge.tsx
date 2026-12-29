import type { ReactNode } from 'react'
import { cx } from '../cx'

const looks = {
  new: ['bg-teal-mint', 'Nouveau'],
  'promo-pink': ['bg-pink-300', '-10 %'],
  'promo-orange': ['bg-pink-400', '-30 %'],
  'promo-red': ['bg-error text-inverse', '-50 %'],
  'in-stock': ['bg-teal-mint', 'En stock'],
  'limited-stock': ['bg-orange-soft', 'Stock limité'],
  'low-stock': ['bg-brand', 'Stock bas'],
  'sold-out': ['bg-error text-inverse', 'Stock épuisé'],
  pending: ['border border-teal-mint bg-surface', 'En attente'],
  shipped: ['bg-pink-light', 'Expédiée'],
  delivered: ['bg-teal-mint', 'Livrée'],
  cancelled: ['bg-error text-inverse', 'Annulée'],
  draft: ['border border-teal-mint bg-surface', 'Brouillon'],
} as const

export type BadgeVariant = keyof typeof looks

export type BadgeProps = {
  /** Sens du badge : nouveauté, promotion, stock ou statut de commande. */
  variant?: BadgeVariant
  /** Texte. Par défaut : le libellé prévu dans Figma pour cette variante. */
  children?: ReactNode
  className?: string
}

/** Étiquette courte, non cliquable. */
export function Badge({ variant = 'new', children, className }: BadgeProps) {
  const [look, label] = looks[variant]
  return (
    <span
      className={cx(
        'type-small inline-flex min-h-[var(--atom-badge-height)] w-fit items-center rounded-sm px-[var(--atom-badge-padding-x)] whitespace-nowrap',
        !look.includes('text-') && 'text-primary',
        look,
        className,
      )}
    >
      {children ?? label}
    </span>
  )
}
