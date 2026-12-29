import { cx } from '../cx'
import { Icon, type IconName } from '../atoms/Icon'

export type FeatureProps = {
  /** Pictogramme. */
  icon: IconName
  /** Titre. */
  title: string
  /** Texte principal. */
  text: string
  /** column : icône au-dessus. row : icône à gauche, plus petite. */
  layout?: 'column' | 'row'
}

/** Argument de réassurance : icône, titre et phrase courte. */
export function Feature({ icon, title, text, layout = 'column' }: FeatureProps) {
  const column = layout === 'column'
  return (
    <div className={cx('flex gap-md', column && 'flex-col')}>
      <span className={cx('inline-flex shrink-0 rounded-full border border-strong p-[5px]', column ? 'size-[76px]' : 'size-16')}>
        <span className="inline-flex flex-1 items-center justify-center rounded-full bg-pink-light">
          <Icon name={icon} size={column ? 32 : 24} />
        </span>
      </span>
      <div className="flex flex-col gap-xs">
        <h3 className="type-h3">{title}</h3>
        <p className="type-body">{text}</p>
      </div>
    </div>
  )
}
