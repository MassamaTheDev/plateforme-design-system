import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx } from '../cx'
import { Icon } from './Icon'

export type CheckboxProps = Omit<ComponentPropsWithRef<'input'>, 'type'> & {
  /** Texte à côté de la case. Sans lui, fournir aria-label. */
  label?: ReactNode
  /** Contour rouge. Le message d'erreur est porté par le groupe ou le formulaire. */
  error?: boolean
}

/** Case à cocher. */
export function Checkbox({ label, error, className, ...rest }: CheckboxProps) {
  // Sans texte, un simple <span> : le composant peut alors vivre dans un <label> parent.
  const Wrapper = label ? 'label' : 'span'
  return (
    <Wrapper className={cx('inline-flex items-center gap-sm has-disabled:opacity-40', className)}>
      <span className="relative inline-flex shrink-0">
        <input
          type="checkbox"
          aria-invalid={error || undefined}
          className={cx('peer size-6 appearance-none rounded-xs bg-white', error ? 'border-2 border-error' : 'border border-neutral-300')}
          {...rest}
        />
        <Icon name="check" size={20} className="pointer-events-none absolute inset-0 m-auto hidden text-pink-bubblegum peer-checked:block" />
      </span>
      {label && <span className="type-body">{label}</span>}
    </Wrapper>
  )
}
