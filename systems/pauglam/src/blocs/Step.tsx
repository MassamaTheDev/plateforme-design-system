import { cx } from '../cx'

export type StepProps = {
  /** Numéro affiché dans la pastille. */
  number: number
  /** Titre. */
  title: string
  /** Détail, affiché sur desktop seulement. */
  text?: string
  /** Trait vers l'étape suivante, sur desktop. */
  connector?: boolean
}

/** Étape numérotée d'un mode d'emploi. */
export function Step({ number, title, text, connector = true }: StepProps) {
  return (
    <div className="flex items-center gap-md desktop:flex-col desktop:items-stretch">
      <div className="flex items-center gap-sm">
        <span className="type-h3 inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand">{number}</span>
        <span aria-hidden className={cx('hidden h-[2px] flex-1 bg-neutral-300', connector && 'desktop:block')} />
      </div>
      <div className="flex flex-col gap-xs">
        <h3 className="type-h3">{title}</h3>
        {text && <p className="type-body hidden desktop:block">{text}</p>}
      </div>
    </div>
  )
}
