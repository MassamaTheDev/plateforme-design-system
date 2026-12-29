import { cx } from '../cx'

export type IngredientCardProps = {
  /** Nom de l'ingrédient. */
  name: string
  /** Bénéfice pour la peau. */
  benefit: string
  /** Adresse de l'image. */
  image: string
  className?: string
}

/** Ingrédient et son bénéfice. */
export function IngredientCard({ name, benefit, image, className }: IngredientCardProps) {
  return (
    <article className={cx('flex w-full max-w-[220px] flex-col items-center gap-sm rounded-lg border border-default bg-surface p-md text-center transition-colors hover:bg-teal-mint', className)}>
      <img src={image} alt="" loading="lazy" className="size-[70px] rounded-full object-cover" />
      <h3 className="type-h3">{name}</h3>
      <p className="type-small">{benefit}</p>
    </article>
  )
}
