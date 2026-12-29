import type { ComponentPropsWithRef } from 'react'
import { cx } from '../cx'

export type TextLinkProps = ComponentPropsWithRef<'a'>

/** Lien dans un texte ou en bout de section. Toujours souligné. */
export function TextLink({ className, href, children, ...rest }: TextLinkProps) {
  const classes = cx('type-strong w-fit underline underline-offset-4 transition-colors hover:text-link hover:decoration-pink-bubblegum active:decoration-pink-600', className)
  if (href === undefined) {
    return (
      <button type="button" className={classes} {...(rest as ComponentPropsWithRef<'button'>)}>
        {children}
      </button>
    )
  }
  return (
    <a href={href} className={classes} {...rest}>
      {children}
    </a>
  )
}
