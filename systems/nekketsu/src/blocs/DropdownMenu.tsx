import type { ComponentPropsWithoutRef } from 'react'

export type DropdownMenuProps = ComponentPropsWithoutRef<'div'>

export function DropdownMenu({ className = '', ...props }: DropdownMenuProps) {
  return (
    <div role="menu" className={`inline-flex flex-col rounded-[9px] border border-(--color-line) bg-(--color-menu) p-1 shadow-[0_2px_10px_#00000024,0_30px_70px_-20px_#0000008c,inset_0_1.5px_0_#ffffff4d] backdrop-blur-[24px] ${className}`} {...props} />
  )
}
