import type { ComponentPropsWithRef } from 'react'
import { cx } from '../cx'

export type NavItemProps = ComponentPropsWithRef<'a'> & {
  /** Page en cours : texte rose foncé et aria-current. */
  current?: boolean
}

const look =
  "type-nav relative inline-block w-fit text-left after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100 active:text-brand"

/** Entrée de menu. Avec href : un lien. Sans href : un bouton. */
export function NavItem({ current, className, href, children, ...rest }: NavItemProps) {
  const classes = cx(look, current && 'text-brand after:scale-x-100', className)
  if (href === undefined) {
    return (
      <button type="button" className={classes} {...(rest as ComponentPropsWithRef<'button'>)}>
        {children}
      </button>
    )
  }
  return (
    <a href={href} aria-current={current ? 'page' : undefined} className={classes} {...rest}>
      {children}
    </a>
  )
}
