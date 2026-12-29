import type { ComponentPropsWithRef } from 'react'
import { cx } from '../cx'
import { Icon } from './Icon'

export type PaginationProps = {
  /** Page affichée, à partir de 1. */
  page: number
  /** Nombre total de pages. */
  pageCount: number
  /** Reçoit le numéro de la page demandée. */
  onChange: (page: number) => void
  className?: string
}

const jump = 'inline-flex size-11 items-center justify-center rounded-sm bg-teal-mint transition-colors enabled:hover:bg-brand disabled:opacity-40'
const text = 'type-strong hidden min-h-12 items-center rounded-md px-md transition-colors enabled:hover:bg-pink-light disabled:opacity-40 desktop:inline-flex'

/** Navigation entre pages de résultats. Cinq numéros au plus autour de la page en cours. */
export function Pagination({ page, pageCount, onChange, className }: PaginationProps) {
  const start = Math.max(1, Math.min(page - 2, pageCount - 4))
  const pages = Array.from({ length: Math.min(5, pageCount) }, (_, i) => start + i)
  return (
    <nav aria-label="Pagination" className={cx('flex flex-wrap items-center gap-xs', className)}>
      <button type="button" className={jump} aria-label="Première page" disabled={page === 1} onClick={() => onChange(1)}>
        <Icon name="chevrons-left" />
      </button>
      <button type="button" className={text} disabled={page === 1} onClick={() => onChange(page - 1)}>
        Précédent
      </button>
      {pages.map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`Page ${n}`}
          aria-current={n === page ? 'page' : undefined}
          onClick={() => onChange(n)}
          className={cx('type-body size-11 rounded-md transition-colors desktop:size-12', n === page ? 'bg-brand' : 'hover:bg-pink-light')}
        >
          {n}
        </button>
      ))}
      <button type="button" className={text} disabled={page === pageCount} onClick={() => onChange(page + 1)}>
        Suivant
      </button>
      <button type="button" className={jump} aria-label="Dernière page" disabled={page === pageCount} onClick={() => onChange(pageCount)}>
        <Icon name="chevrons-right" />
      </button>
    </nav>
  )
}

/** Alternative à la pagination : ajoute les résultats à la suite. */
export function LoadMoreButton({ children = 'Charger plus', className, ...rest }: ComponentPropsWithRef<'button'>) {
  return (
    <button
      type="button"
      className={cx('type-button inline-flex min-h-[46px] items-center rounded-md border border-default bg-white px-lg transition-colors hover:bg-pink-light', className)}
      {...rest}
    >
      {children}
    </button>
  )
}
