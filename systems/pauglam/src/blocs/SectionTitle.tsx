import type { ReactNode } from 'react'
import { cx } from '../cx'
import { TextLink } from '../atoms/TextLink'

export type SectionTitleProps = {
  /** Titre. */
  title: ReactNode
  /** Phrase sous le titre. */
  subtitle?: ReactNode
  /** Niveau du titre : il fixe la balise et la taille. */
  level?: 'h1' | 'h2' | 'h3'
  /** Alignement du texte. */
  align?: 'left' | 'center'
  /** Lien « Voir tout » à droite du titre. */
  link?: { label: string; href: string }
  className?: string
}

/** Titre de section, avec sous-titre et lien facultatifs. */
export function SectionTitle({ title, subtitle, level = 'h2', align = 'left', link, className }: SectionTitleProps) {
  const Heading = level
  return (
    <div className={cx('flex items-end gap-md', className)}>
      <div className={cx('flex flex-1 flex-col gap-sm', align === 'center' && 'items-center text-center')}>
        <Heading className={{ h1: 'type-h1', h2: 'type-h2', h3: 'type-h3' }[level]}>{title}</Heading>
        {subtitle && <p className="type-body">{subtitle}</p>}
      </div>
      {link && (
        <TextLink href={link.href} className="shrink-0">
          {link.label}
        </TextLink>
      )}
    </div>
  )
}
