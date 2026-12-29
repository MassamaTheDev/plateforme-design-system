import type { ComponentPropsWithRef } from 'react'
import { cx } from '../cx'

export type TocLinkProps = ComponentPropsWithRef<'a'> & {
  /** Section en cours de lecture. */
  active?: boolean
}

/** Lien d'un sommaire. */
export function TocLink({ active, className, ...rest }: TocLinkProps) {
  return (
    <a
      aria-current={active ? 'location' : undefined}
      className={cx(
        'block py-xs pl-md transition-colors',
        active ? 'type-strong border-l-3 border-strong' : 'type-small border-l-2 border-neutral-200 hover:border-strong',
        className,
      )}
      {...rest}
    />
  )
}
