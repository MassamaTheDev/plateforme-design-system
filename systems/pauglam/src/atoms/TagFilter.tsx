import type { ComponentPropsWithRef } from 'react'
import { cx } from '../cx'

export type TagFilterProps = ComponentPropsWithRef<'button'> & {
  /** Le filtre est-il appliqué ? */
  active?: boolean
}

/** Pastille de filtre à activer ou désactiver. */
export function TagFilter({ active = false, className, ...rest }: TagFilterProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cx(
        'type-small inline-flex min-h-10 items-center rounded-lg border-2 px-md transition-colors',
        active ? 'border-teal-mint bg-teal-mint text-primary' : 'border-neutral-300 text-neutral-800 hover:border-teal-mint',
        className,
      )}
      {...rest}
    />
  )
}
