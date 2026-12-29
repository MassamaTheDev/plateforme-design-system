import { Icon } from '../atoms/Icon'
import { TocLink } from '../blocs/TocLink'
import type { NavLink } from './Header'

export type TocProps = {
  /** Sections de la page. */
  items: NavLink[]
  /** Adresse de la section en cours, par exemple « #livraison ». */
  activeHref: string
  /** Titre. */
  title?: string
  className?: string
}

/** Sommaire d'une longue page. Sur mobile, il se replie dans un volet. */
export function Toc({ items, activeHref, title = 'Sommaire', className }: TocProps) {
  const links = (
    <ul className="flex flex-col gap-2xs">
      {items.map((item) => (
        <li key={item.href}>
          <TocLink href={item.href} active={item.href === activeHref}>
            {item.label}
          </TocLink>
        </li>
      ))}
    </ul>
  )
  return (
    <nav aria-label={title} className={className}>
      <div className="hidden max-w-[280px] flex-col gap-sm desktop:flex">
        <p className="type-strong">{title}</p>
        {links}
      </div>
      <details className="group rounded-md border border-default bg-surface p-md desktop:hidden">
        <summary className="type-strong flex list-none items-center justify-between gap-sm rounded-xs [&::-webkit-details-marker]:hidden">
          {title}
          <span className="truncate group-open:hidden">{items.find((item) => item.href === activeHref)?.label}</span>
          <Icon name="chevrons-down" className="transition-transform group-open:rotate-180" />
        </summary>
        <div className="mt-sm">{links}</div>
      </details>
    </nav>
  )
}
