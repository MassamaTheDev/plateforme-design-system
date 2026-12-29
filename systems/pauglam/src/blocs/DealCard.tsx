import { cx } from '../cx'
import { Badge } from '../atoms/Badge'
import { Icon } from '../atoms/Icon'
import { Price } from '../atoms/Price'

export type DealCardProps = {
  /** Titre. */
  title: string
  /** Adresse de l'image. */
  image: string
  /** Page de destination. */
  href: string
  /** Prix réduit en euros. */
  price: number
  /** Ancien prix en euros, affiché barré. */
  oldPrice: number
  /** Réduction affichée, par exemple « -30 % ». */
  discount: string
  /** Temps restant, un élément par pastille. Sa présence fait de l'offre une vente flash. */
  countdown?: string[]
  className?: string
}

/** Carte de bon plan ou de vente flash. */
export function DealCard({ title, image, href, price, oldPrice, discount, countdown, className }: DealCardProps) {
  return (
    <article className={cx('group relative flex h-[420px] w-full max-w-[324px] flex-col justify-between overflow-hidden rounded-lg p-md', className)}>
      <img src={image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="relative flex items-start justify-between gap-sm">
        <Badge variant={countdown ? 'promo-red' : 'promo-pink'}>{discount}</Badge>
        {countdown && (
          <p className="flex gap-2xs">
            <span className="sr-only">Temps restant : </span>
            {countdown.map((part) => (
              <span key={part} className="type-small inline-flex min-h-[30px] items-center rounded-sm bg-cream-soft px-sm">
                {part}
              </span>
            ))}
          </p>
        )}
      </div>
      <div className="relative flex items-center justify-between gap-md rounded-md bg-surface p-md">
        <div className="flex flex-col gap-2xs">
          <h3 className="type-h3">
            <a href={href} className="after:absolute after:inset-0 after:rounded-md">
              {title}
            </a>
          </h3>
          <Price type="promo" amount={price} oldAmount={oldPrice} />
        </div>
        <span aria-hidden className="inline-flex size-10 shrink-0 items-center justify-center rounded-sm bg-teal-mint transition-colors group-hover:bg-brand">
          <Icon name="chevron-right" size={20} />
        </span>
      </div>
    </article>
  )
}
