import type { ReactNode } from 'react'
import { cx } from '../cx'

export type TextBlockProps = {
  /** Une entrée par colonne, quatre au plus. */
  columns: { heading?: string; text: ReactNode }[]
  className?: string
}

const grids = ['max-w-[720px]', 'desktop:grid-cols-2', 'desktop:grid-cols-3', 'desktop:grid-cols-4']

/** Texte courant sur une à quatre colonnes. Une seule colonne sur mobile. */
export function TextBlock({ columns, className }: TextBlockProps) {
  return (
    <div className={cx('grid gap-xl', grids[Math.min(columns.length, 4) - 1], className)}>
      {columns.map((column, i) => (
        <div key={i} className="flex flex-col gap-sm">
          {column.heading && <h3 className="type-h3">{column.heading}</h3>}
          <div className="type-body flex flex-col gap-md [&_a]:font-bold [&_a]:text-link [&_a]:underline">{column.text}</div>
        </div>
      ))}
    </div>
  )
}
