import { cx } from '../cx'
import { CtaActions, type Action } from '../blocs/CtaActions'

export type CtaBannerProps = {
  /** Titre. */
  title: string
  /** Une ou deux actions (voir CtaActions). */
  actions: Action[]
  /** simple : centré, sans image. image : photo à droite. image-bg : photo en fond. */
  variant?: 'simple' | 'image' | 'image-bg'
  /** Photo, pour les variantes image et image-bg. */
  image?: string
}

/** Bandeau d'appel à l'action, sur toute la largeur. */
export function CtaBanner({ title, actions, variant = 'simple', image }: CtaBannerProps) {
  const buttons = actions.map((action) => ({ variant: 'mono' as const, ...action }))
  const simple = variant === 'simple'
  return (
    <section
      className={cx(
        'relative flex flex-col gap-lg overflow-hidden bg-brand px-page-x py-lg desktop:py-2xl',
        variant === 'image' && 'desktop:flex-row desktop:items-center desktop:justify-between desktop:gap-2xl',
        variant === 'image-bg' && 'min-h-[420px] justify-end desktop:min-h-60 desktop:justify-center',
      )}
    >
      {variant === 'image-bg' && <img src={image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />}
      <div className={cx('relative flex flex-1 flex-col gap-lg', simple && 'text-center', variant === 'image-bg' && 'flex-none')}>
        <h2 className="type-h3">{title}</h2>
        <CtaActions actions={buttons} size="l" layout={simple ? 'row-center' : 'row-start'} />
      </div>
      {variant === 'image' && <img src={image} alt="" loading="lazy" className="h-36 w-full rounded-lg object-cover desktop:w-80" />}
    </section>
  )
}
