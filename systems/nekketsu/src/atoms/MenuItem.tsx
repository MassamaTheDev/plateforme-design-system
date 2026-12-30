import type { ComponentPropsWithoutRef } from 'react'

export type MenuItemProps = ComponentPropsWithoutRef<'button'> & { checked?: boolean }

export function MenuItem({ checked, className = '', children, ...props }: MenuItemProps) {
  return (
    <button type="button" role={checked === undefined ? 'menuitem' : 'menuitemcheckbox'} aria-checked={checked}
      className={`flex w-[200px] cursor-pointer items-center gap-2 rounded-[6px] py-[5px] pr-3 pl-2 text-left font-sans text-[13px] leading-[1.2] font-medium text-(--color-fg) enabled:hover:bg-(--color-action) enabled:hover:text-white enabled:focus-visible:bg-(--color-action) enabled:focus-visible:text-white disabled:cursor-default disabled:text-(--color-fg-soft) ${className}`}
      {...props}>
      <span aria-hidden className="w-3 shrink-0">{checked ? '✓' : ''}</span>
      {children}
    </button>
  )
}
