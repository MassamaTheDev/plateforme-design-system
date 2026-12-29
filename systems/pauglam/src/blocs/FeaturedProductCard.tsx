import { cx } from '../cx'
import { Badge } from '../atoms/Badge'
import { Button } from '../atoms/Button'
import { NavItem } from '../atoms/NavItem'
import { Price } from '../atoms/Price'
import { Rating } from '../atoms/Rating'

export type FeaturedProductCardProps = {
  /** Titre. */
  title: string
  /** Texte court sous le titre. */
  description: string
  /** Adresse de l'image. */
  image: string
  /** Prix en euros. */
  price: number
  /** Page de destination. */
  href: string
  /** Ajout au panier. */
  onAdd: () => void
  /** Texte du badge. */
  badge?: string
  /** Note de 0 à 5. */
  rating?: number
  /** Nombre d'avis. */
  reviewCount?: number
  /** horizontal : image à gauche sur desktop. Sur mobile, la carte est toujours verticale. */
  layout?: 'horizontal' | 'vertical'
}

/** Mise en avant d'un seul produit. */
export function FeaturedProductCard({ title, description, image, price, href, onAdd, badge, rating, reviewCount, layout = 'horizontal' }: FeaturedProductCardProps) {
  const horizontal = layout === 'horizontal'
  return (
    <article className={cx('flex w-full flex-col overflow-hidden rounded-xl border border-default bg-cream-soft', horizontal ? 'max-w-[360px] desktop:max-w-[720px] desktop:flex-row' : 'max-w-[360px]')}>
      <img src={image} alt="" loading="lazy" className={cx('h-[300px] w-full object-cover', horizontal && 'desktop:h-auto desktop:w-[320px]')} />
      <div className={cx('flex flex-1 flex-col items-start justify-center gap-md p-lg', horizontal && 'desktop:p-xl')}>
        {badge && <Badge>{badge}</Badge>}
        <h3 className={cx('type-h3', horizontal && 'desktop:type-h2')}>{title}</h3>
        <p className="type-body">{description}</p>
        {rating !== undefined && <Rating value={rating} count={reviewCount} />}
        <Price amount={price} size="lg" />
        <div className={cx('flex w-full flex-col items-start gap-md', horizontal && 'desktop:flex-row desktop:items-center')}>
          <Button onClick={onAdd} className={cx('w-full', horizontal && 'desktop:w-auto')}>
            Ajouter au panier
          </Button>
          <NavItem href={href}>Voir le détail</NavItem>
        </div>
      </div>
    </article>
  )
}
