import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx } from '../cx'

export type RadioProps = Omit<ComponentPropsWithRef<'input'>, 'type'> & {
  /** Texte à côté du bouton. Sans lui, fournir aria-label. */
  label?: ReactNode
  /** Contour rouge. */
  error?: boolean
}

/** Bouton radio : un seul choix parmi les boutons qui partagent le même « name ». */
export function Radio({ label, error, className, ...rest }: RadioProps) {
  // Sans texte, un simple <span> : le composant peut alors vivre dans un <label> parent.
  const Wrapper = label ? 'label' : 'span'
  return (
    <Wrapper className={cx('inline-flex items-center gap-sm has-disabled:opacity-40', className)}>
      <span className="relative inline-flex shrink-0">
        <input
          type="radio"
          aria-invalid={error || undefined}
          className={cx('peer size-[26px] appearance-none rounded-full bg-white', error ? 'border-2 border-error' : 'border border-neutral-300')}
          {...rest}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 m-auto size-4 scale-0 rounded-full bg-brand transition-transform peer-checked:scale-100"
        />
      </span>
      {label && <span className="type-body">{label}</span>}
    </Wrapper>
  )
}
