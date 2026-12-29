import { cx } from '../cx'
import { Badge, type BadgeVariant } from '../atoms/Badge'
import { Button } from '../atoms/Button'
import { FavoriteButton } from '../atoms/FavoriteButton'
import { Price } from '../atoms/Price'
import { Rating } from '../atoms/Rating'

export type ProductCardProps = {
  /** Nom affiché. */
  name: string
  /** Texte court sous le titre. */
  description: string
  /** Prix en euros. */
  price: number
  /** Ancien prix : affiche le prix en promotion. */
  oldPrice?: number
  /** Adresse de l'image. */
  image: string
  /** Page du produit. Toute la carte est cliquable. */
  href: string
  /** Note de 0 à 5. */
  rating?: number
  /** Nombre d'avis. */
  reviewCount?: number
  /** Badge en haut à gauche (variante et texte). */
  badge?: { variant: BadgeVariant; label?: string }
  /** Voile la carte et remplace « Ajouter au panier » par « Me prévenir ». */
  soldOut?: boolean
  /** Le produit est-il dans les favoris ? */
  favorite?: boolean
  /** Ajout ou retrait des favoris. */
  onFavorite?: () => void
  /** Ajout au panier. */
  onAdd?: () => void
  /** Clic sur « Me prévenir », si le produit est épuisé. */
  onNotify?: () => void
  className?: string
}

/** Carte produit du catalogue. Le bouton apparaît au survol et au focus clavier. */
export function ProductCard({
  name, description, price, oldPrice, image, href, rating, reviewCount, badge, soldOut, favorite = false, onFavorite, onAdd, onNotify, className,
}: ProductCardProps) {
  const action = soldOut ? onNotify : onAdd
  return (
    <article
      className={cx(
        'group relative flex w-full max-w-[300px] flex-col overflow-hidden rounded-lg border border-default bg-surface transition-colors hover:border-focus hover:ring-1 hover:ring-pink-bubblegum',
        className,
      )}
    >
      <div className="relative h-[180px] desktop:h-[340px]">
        <img src={image} alt="" loading="lazy" className="size-full object-cover" />
      </div>
      <div className="flex flex-col gap-xs p-3 desktop:p-md">
        {rating !== undefined && <Rating value={rating} count={reviewCount} />}
        <h3 className="type-h3">
          <a href={href} className="after:absolute after:inset-0 after:rounded-lg focus-visible:shadow-none focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-night-blue">
            {name}
          </a>
        </h3>
        <p className="type-small">{description}</p>
        <Price amount={price} type={oldPrice ? 'promo' : 'price'} oldAmount={oldPrice} />
      </div>
      {soldOut && <span aria-hidden className="pointer-events-none absolute inset-0 bg-white/60 transition-colors group-focus-within:bg-error/40 group-hover:bg-error/40" />}
      {(badge || soldOut) && (
        <Badge variant={soldOut ? 'sold-out' : badge?.variant} className="absolute top-md left-md">
          {soldOut ? undefined : badge?.label}
        </Badge>
      )}
      {onFavorite && (
        <FavoriteButton active={favorite} productName={name} onClick={onFavorite} className="absolute top-md right-md z-10 group-hover:bg-pink-light" />
      )}
      {action && (
        <div className="pointer-events-none absolute inset-x-md top-[114px] z-10 opacity-0 transition-opacity group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 desktop:top-[274px]">
          <Button fullWidth variant={soldOut ? 'secondary-alt' : 'primary'} onClick={action} aria-label={`${soldOut ? 'Me prévenir' : 'Ajouter au panier'} : ${name}`}>
            {soldOut ? 'Me prévenir' : 'Ajouter au panier'}
          </Button>
        </div>
      )}
    </article>
  )
}
