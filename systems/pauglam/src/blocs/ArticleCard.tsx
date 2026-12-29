import { cx } from '../cx'
import { Image } from '../atoms/Image'

export type ArticleCardProps = {
  /** Rubrique de l'article. */
  category: string
  /** Titre. */
  title: string
  /** Résumé en une ou deux lignes. */
  excerpt: string
  /** Temps de lecture, par exemple « 4 min de lecture ». */
  readingTime: string
  /** Adresse de l'image. */
  image: string
  /** Page de destination. */
  href: string
  /** large : image au-dessus. list : image à gauche sur desktop. */
  layout?: 'large' | 'list'
}

/** Article de blog. Toute la carte est cliquable. */
export function ArticleCard({ category, title, excerpt, readingTime, image, href, layout = 'large' }: ArticleCardProps) {
  const list = layout === 'list'
  return (
    <article className={cx('group relative flex w-full flex-col', list ? 'max-w-[640px] gap-lg desktop:flex-row desktop:items-center' : 'max-w-[400px] gap-md')}>
      <Image src={image} alt="" ratio={list ? '4:3' : '16:9'} className={cx(list && 'shrink-0 desktop:w-60')} />
      <div className="flex flex-col gap-xs">
        <p className="type-strong">{category}</p>
        <h3 className="type-h3">
          <a href={href} className="underline-offset-4 group-hover:underline after:absolute after:inset-0">
            {title}
          </a>
        </h3>
        <p className="type-body">{excerpt}</p>
        <p className="type-small">{readingTime}</p>
      </div>
    </article>
  )
}
