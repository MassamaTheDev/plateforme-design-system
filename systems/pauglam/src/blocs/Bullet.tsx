import type { ReactNode } from 'react'
import { Icon, type IconName } from '../atoms/Icon'

export type BulletProps = {
  /** Texte de la ligne. */
  children: ReactNode
  /** dot : point. check : coche. icon : pictogramme au choix. */
  marker?: 'dot' | 'check' | 'icon'
  /** Pictogramme pour marker="icon". */
  icon?: IconName
}

/** Ligne d'une liste à puces. À placer dans un <ul> (voir Bullets). */
export function Bullet({ children, marker = 'dot', icon = 'heart' }: BulletProps) {
  return (
    <li className="type-body flex gap-sm">
      <span aria-hidden className="flex h-[1lh] w-6 shrink-0 items-center justify-center">
        {marker === 'dot' && <span className="size-2 rounded-full bg-brand" />}
        {marker === 'check' && (
          <span className="inline-flex size-6 items-center justify-center rounded-full bg-teal-mint">
            <Icon name="check" size={16} />
          </span>
        )}
        {marker === 'icon' && <Icon name={icon} />}
      </span>
      <span>{children}</span>
    </li>
  )
}
