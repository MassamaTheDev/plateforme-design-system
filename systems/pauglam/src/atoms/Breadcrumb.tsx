import { cx } from '../cx'
import { Icon } from './Icon'

export type BreadcrumbItem = { label: string; href: string }

export type BreadcrumbProps = {
  /** Du plus général au plus précis. Le dernier est la page en cours. */
  items: BreadcrumbItem[]
  className?: string
}

/** Fil d'Ariane. Sur mobile, seul le retour vers le niveau parent reste visible. */
export function Breadcrumb({ items, className }: BreadcrumbProps) {
  const last = items.length - 1
  return (
    <nav aria-label="Fil d'Ariane" className={className}>
      <ol className="flex flex-wrap items-center gap-sm">
        {items.map((item, i) => (
          <li key={item.href} className={cx('items-center gap-sm', i === last - 1 ? 'flex' : 'hidden desktop:flex')}>
            {i > 0 && <Icon name="caret-right" size={12} className="hidden desktop:block" />}
            {i === last - 1 && <Icon name="caret-left" size={12} className="desktop:hidden" />}
            {i === last ? (
              <span aria-current="page" className="type-strong">
                {item.label}
              </span>
            ) : (
              <a href={item.href} className="type-small text-neutral-800 underline-offset-4 hover:text-link hover:underline active:decoration-pink-400">
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
