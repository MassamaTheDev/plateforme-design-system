import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx } from '../cx'

export type SwitchProps = Omit<ComponentPropsWithRef<'input'>, 'type'> & {
  /** Texte à côté de l'interrupteur. Sans lui, fournir aria-label. */
  label?: ReactNode
}

/** Interrupteur : effet immédiat, sans bouton de validation. */
export function Switch({ label, className, ...rest }: SwitchProps) {
  return (
    <label className={cx('inline-flex items-center gap-sm has-disabled:opacity-40', className)}>
      <span className="relative inline-flex shrink-0">
        <input
          type="checkbox"
          role="switch"
          className="peer h-5 w-[34px] appearance-none rounded-full bg-[linear-gradient(var(--neutral-200),var(--neutral-200))] bg-[length:100%_14px] bg-center bg-no-repeat checked:bg-[linear-gradient(var(--brand-pink-light),var(--brand-pink-light))]"
          {...rest}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 size-5 rounded-full bg-neutral-500 shadow-sm transition peer-checked:translate-x-[14px] peer-checked:bg-orange-soft"
        />
      </span>
      {label && <span className="type-body">{label}</span>}
    </label>
  )
}
