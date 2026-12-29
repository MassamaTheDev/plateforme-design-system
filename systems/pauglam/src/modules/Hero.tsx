import { cx } from '../cx'
import { Image } from '../atoms/Image'
import { CtaActions, type Action } from '../blocs/CtaActions'

export type HeroProps = {
  /** Titre. */
  title: string
  /** Phrase sous le titre. */
  subtitle: string
  /** Une ou deux actions. */
  actions: Action[]
  /** Inutile pour le format centered. */
  image?: string
  /** Texte alternatif de l'image. */
  imageAlt?: string
  /** split-* : texte et image côte à côte. centered : texte seul. image-* : image en fond, carte de texte de ce côté. */
  layout?: 'split-left' | 'split-right' | 'centered' | 'image-left' | 'image-right'
}

/** Bandeau d'ouverture d'une page. Un seul par page : il porte le <h1>. */
export function Hero({ title, subtitle, actions, image, imageAlt = '', layout = 'split-left' }: HeroProps) {
  if (layout === 'image-left' || layout === 'image-right') {
    return (
      <section
        className={cx(
          'relative flex min-h-[700px] items-end overflow-hidden rounded-xl p-lg desktop:min-h-[560px] desktop:items-center desktop:p-2xl',
          layout === 'image-right' && 'desktop:justify-end',
        )}
      >
        <img src={image} alt={imageAlt} className="absolute inset-0 size-full object-cover" />
        <div className="relative flex w-full max-w-[560px] flex-col gap-sm rounded-lg bg-surface p-panel desktop:gap-lg">
          <h1 className="type-h2">{title}</h1>
          <p className="type-body">{subtitle}</p>
          <CtaActions actions={actions} />
        </div>
      </section>
    )
  }

  if (layout === 'centered') {
    return (
      <section className="flex justify-center rounded-xl bg-pink-light px-lg py-2xl text-center desktop:px-2xl desktop:py-3xl">
        <div className="flex max-w-[760px] flex-col gap-lg">
          <h1 className="type-h1">{title}</h1>
          <p className="type-body">{subtitle}</p>
          <CtaActions actions={actions} layout="row-center" />
        </div>
      </section>
    )
  }

  return (
    <section className="grid items-center gap-2xl rounded-xl bg-pink-light p-lg desktop:grid-cols-2 desktop:p-2xl">
      <div className="flex flex-col gap-lg">
        <h1 className="type-h1">{title}</h1>
        <p className="type-body">{subtitle}</p>
        <CtaActions actions={actions} />
      </div>
      <Image src={image} alt={imageAlt} ratio="4:3" eager className={cx(layout === 'split-right' && 'desktop:-order-1')} />
    </section>
  )
}
