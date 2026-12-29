import { Badge } from '../atoms/Badge'
import { Button } from '../atoms/Button'
import { Price } from '../atoms/Price'

export type BundleCardProps = {
  /** Titre. */
  title: string
  /** Contenu du coffret. */
  description: string
  /** Trois photos au plus, présentées en cercles. */
  images: string[]
  /** Prix du coffret en euros. */
  price: number
  /** Prix des articles séparés. Ignoré pour un coffret à composer. */
  oldPrice?: number
  /** gift-set : coffret prêt. custom : à composer, prix « à partir de ». */
  type?: 'gift-set' | 'custom'
  /** Texte du badge. */
  badge?: string
  /** Clic sur le bouton de la carte. */
  onAction: () => void
}

/** Carte coffret. */
export function BundleCard({ title, description, images, price, oldPrice, type = 'gift-set', badge, onAction }: BundleCardProps) {
  const custom = type === 'custom'
  return (
    <article className="flex w-full max-w-[360px] flex-col items-start gap-md rounded-lg border border-default bg-surface p-lg">
      <div className="flex w-full justify-center -space-x-6">
        {images.slice(0, 3).map((src, i) => (
          <img key={i} src={src} alt="" loading="lazy" className="size-28 rounded-full border-4 border-white object-cover" />
        ))}
      </div>
      {badge && <Badge variant={custom ? 'new' : 'promo-orange'}>{badge}</Badge>}
      <h3 className="type-h3">{title}</h3>
      <p className="type-small">{description}</p>
      <Price amount={price} oldAmount={oldPrice} type={custom ? 'from' : oldPrice ? 'promo' : 'price'} />
      <Button fullWidth onClick={onAction}>
        {custom ? 'Composer mon coffret' : 'Ajouter au panier'}
      </Button>
    </article>
  )
}
