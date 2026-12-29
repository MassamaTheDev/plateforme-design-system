import { cx } from '../cx'
import { Image } from '../atoms/Image'

export type CategoryCardProps = {
  /** Titre. */
  title: string
  /** Nombre de produits. */
  count: number
  /** Adresse de l'image. */
  image: string
  /** Page de destination. */
  href: string
  /** Grande ou petite vignette. */
  size?: 'large' | 'small'
  className?: string
}

/** Accès à une catégorie du catalogue. */
export function CategoryCard({ title, count, image, href, size = 'large', className }: CategoryCardProps) {
  const large = size === 'large'
  return (
    <a href={href} className={cx('group flex w-full flex-col rounded-lg', large ? 'max-w-[400px] gap-md' : 'max-w-[200px] gap-sm', className)}>
      <Image src={image} alt="" ratio={large ? '4:3' : '1:1'} />
      <span className="flex flex-col gap-2xs">
        <span className={cx('underline-offset-4 group-hover:underline', large ? 'type-h3' : 'type-strong')}>{title}</span>
        <span className="type-small">{count > 1 ? `${count} produits` : `${count} produit`}</span>
      </span>
    </a>
  )
}
