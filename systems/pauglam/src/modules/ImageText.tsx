import { cx } from '../cx'
import { Button } from '../atoms/Button'
import { Image } from '../atoms/Image'
import type { Action } from '../blocs/CtaActions'

export type ImageTextProps = {
  /** Titre. */
  title: string
  /** Texte principal. */
  text: string
  /** Adresse de l'image. */
  image: string
  /** Texte alternatif de l'image. */
  imageAlt: string
  /** Bouton d'action (libellé, puis href ou onClick). */
  action?: Action
  /** Place de l'image. left et right deviennent « au-dessus » sur mobile. */
  imagePosition?: 'left' | 'right' | 'top' | 'down'
}

/** Image et texte côte à côte ou empilés. */
export function ImageText({ title, text, image, imageAlt, action, imagePosition = 'left' }: ImageTextProps) {
  const side = imagePosition === 'left' || imagePosition === 'right'
  return (
    <section className={cx('grid items-center gap-lg', side ? 'desktop:grid-cols-2 desktop:gap-2xl' : 'max-w-[360px]')}>
      <Image src={image} alt={imageAlt} ratio="4:3" className={cx(imagePosition === 'right' && 'desktop:order-1', imagePosition === 'down' && 'order-1')} />
      <div className="flex flex-col items-start gap-md">
        <h2 className={cx('type-h3', side && 'desktop:type-h2')}>{title}</h2>
        <p className="type-body">{text}</p>
        {action && (
          <Button variant={action.variant ?? 'secondary'} href={action.href} onClick={action.onClick}>
            {action.label}
          </Button>
        )}
      </div>
    </section>
  )
}
