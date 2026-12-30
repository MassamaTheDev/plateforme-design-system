import type { ReactNode } from 'react'
import pointer from '../assets/pointer.svg'

export type DockItemProps = { label: string; icon: ReactNode; onClick?: () => void }

/** Au survol ou au focus : le nom apparaît au-dessus et l'ombre se renforce. */
export function DockItem({ label, icon, onClick }: DockItemProps) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="group relative size-[60px] shrink-0 cursor-pointer rounded-[14px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-action)">
      <span aria-hidden className="pointer-events-none absolute -top-[33px] left-1/2 z-10 -translate-x-1/2 rounded-[5px] bg-[#ffe390] px-[5px] font-sans text-[16px] leading-[22.4px] font-bold tracking-[-0.64px] whitespace-nowrap text-black opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
        {label}
        <img src={pointer} alt="" className="absolute top-full left-1/2 w-4 -translate-x-1/2 -scale-y-100 -mt-0.5" />
      </span>
      <span className="relative block size-[60px] drop-shadow-[0_1px_2px_#0c0c0d26] group-hover:drop-shadow-[0_2px_3px_#0000004d] group-focus-visible:drop-shadow-[0_2px_3px_#0000004d]">{icon}</span>
    </button>
  )
}
