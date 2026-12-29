import type { ComponentPropsWithRef } from 'react'
import { cx } from '../cx'

const ratios = { '1:1': 'aspect-square', '4:3': 'aspect-[4/3]', '16:9': 'aspect-video' }

export type ImageProps = Omit<ComponentPropsWithRef<'img'>, 'loading'> & {
  /** Description de l'image. Chaîne vide si elle est purement décorative. */
  alt: string
  /** Proportions du cadre. L'image est recadrée pour le remplir. */
  ratio?: keyof typeof ratios
  /** Légende sous l'image. */
  caption?: string
  /** Charge l'image tout de suite. À réserver à l'image principale, en haut de page. */
  eager?: boolean
}

/** Image au bon format, avec fond d'attente. Sans src, seul le fond d'attente s'affiche. */
export function Image({ src, alt, ratio = '1:1', caption, eager, className, ...rest }: ImageProps) {
  return (
    <figure className={cx('w-full', className)}>
      <div className={cx('relative flex items-center justify-center overflow-hidden rounded-lg bg-page', ratios[ratio])}>
        <span aria-hidden className={cx('size-16 max-w-1/3 rounded-full bg-pink-light', !src && 'animate-pulse')} />
        {src && <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} className="absolute inset-0 size-full object-cover" {...rest} />}
      </div>
      {caption && <figcaption className="type-note mt-sm">{caption}</figcaption>}
    </figure>
  )
}
