import { cx } from '../cx'
import { Button, type ButtonSize, type ButtonVariant } from '../atoms/Button'

export type Action = {
  label: string
  /** Avec href : un lien. Sinon : un bouton. */
  href?: string
  onClick?: () => void
  /** Par défaut : primary pour la première action, secondary pour la suivante. */
  variant?: ButtonVariant
}

const layouts = {
  'row-start': 'flex-col desktop:flex-row desktop:justify-start',
  'row-center': 'flex-col desktop:flex-row desktop:justify-center',
  'row-end': 'flex-col desktop:flex-row desktop:justify-end',
  stack: 'flex-col',
}

export type CtaActionsProps = {
  /** Une ou deux actions, la principale en premier. */
  actions: Action[]
  /** Alignement sur desktop. Sur mobile, les boutons s'empilent en pleine largeur. */
  layout?: keyof typeof layouts
  /** Taille des boutons (voir Button). */
  size?: ButtonSize
  /** Garde les boutons côte à côte, même sur mobile. */
  inline?: boolean
  className?: string
}

/** Un ou deux boutons d'appel à l'action. */
export function CtaActions({ actions, layout = 'row-start', size = 'xl', inline, className }: CtaActionsProps) {
  return (
    <div className={cx('flex w-full', inline ? 'flex-wrap items-center gap-md' : cx('gap-sm desktop:gap-md', layouts[layout]), className)}>
      {actions.map((action, i) => (
        <Button key={action.label} variant={action.variant ?? (i === 0 ? 'primary' : 'secondary')} size={size} href={action.href} onClick={action.onClick}>
          {action.label}
        </Button>
      ))}
    </div>
  )
}
