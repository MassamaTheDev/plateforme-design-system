import { cx } from '../cx'
import { Badge, type BadgeVariant } from '../atoms/Badge'
import { Button } from '../atoms/Button'
import type { Action } from './CtaActions'

const looks = {
  large: { bg: 'bg-brand', badge: 'promo-red' },
  small: { bg: 'bg-teal-mint', badge: 'promo-pink' },
  'gift-set': { bg: 'bg-orange-soft', badge: 'new' },
} satisfies Record<string, { bg: string; badge: BadgeVariant }>

export type OfferCardProps = {
  /** Titre. */
  title: string
  /** Texte court sous le titre. */
  description: string
  /** Texte du badge. */
  badge: string
  /** Bouton d'action (libellé, puis href ou onClick). */
  action: Action
  /** Photo ronde. Absente du format small. */
  image?: string
  /** large : rose, photo à droite. small : vert d'eau, sans photo. gift-set : orange, photo à gauche. */
  size?: keyof typeof looks
}

/** Bloc promotionnel en couleur. */
export function OfferCard({ title, description, badge, action, image, size = 'large' }: OfferCardProps) {
  const look = looks[size]
  return (
    <article className={cx('flex w-full flex-col gap-lg rounded-xl p-xl', look.bg, size === 'small' ? 'max-w-[480px]' : 'max-w-[720px] desktop:flex-row desktop:items-center')}>
      {image && size !== 'small' && (
        <img
          src={image}
          alt=""
          loading="lazy"
          className={cx('size-40 shrink-0 rounded-full border-4 border-white object-cover', size === 'large' ? 'desktop:order-1 desktop:size-[260px]' : 'desktop:size-[220px]')}
        />
      )}
      <div className="flex flex-1 flex-col items-start gap-md">
        <Badge variant={look.badge}>{badge}</Badge>
        <h3 className="type-h2">{title}</h3>
        <p className="type-body">{description}</p>
        <Button variant={action.variant ?? 'mono'} href={action.href} onClick={action.onClick}>
          {action.label}
        </Button>
      </div>
    </article>
  )
}
