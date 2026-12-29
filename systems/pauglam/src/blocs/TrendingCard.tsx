import { cx } from '../cx'
import { Icon } from '../atoms/Icon'

export type TrendingCardProps = {
  /** Titre. */
  title: string
  /** Texte court sous le titre. */
  description: string
  /** Adresse de l'image. */
  image: string
  /** Ajout au panier. */
  onAdd: () => void
  className?: string
}

/** Carte tendance, en forme d'arche. */
export function TrendingCard({ title, description, image, onAdd, className }: TrendingCardProps) {
  return (
    <article className={cx('flex w-full max-w-[260px] flex-col gap-md rounded-t-[180px] rounded-b-xl bg-teal-mint p-card desktop:max-w-[360px]', className)}>
      <img src={image} alt="" loading="lazy" className="aspect-square w-full rounded-full object-cover" />
      <div className="flex items-center gap-sm desktop:gap-md">
        <div className="flex flex-1 flex-col gap-2xs">
          <h3 className="type-h3">{title}</h3>
          <p className="type-small">{description}</p>
        </div>
        <button
          type="button"
          aria-label={`Ajouter au panier : ${title}`}
          onClick={onAdd}
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-inverse text-inverse transition-colors hover:bg-brand hover:text-primary"
        >
          <Icon name="bag" />
        </button>
      </div>
    </article>
  )
}
