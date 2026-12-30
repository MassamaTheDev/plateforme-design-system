import type { ComponentPropsWithoutRef } from 'react'

export type NoteItemProps = Omit<ComponentPropsWithoutRef<'div'>, 'title'> & { heading: string; content: string; date?: string; image?: string }

/** Ligne de note des présentations, toujours claire. */
export function NoteItem({ heading, content, date, image, className = '', ...props }: NoteItemProps) {
  return (
    <div className={`flex w-full max-w-[303px] items-center gap-[11px] bg-white px-4 py-2 font-sans ${className}`} {...props}>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[16px] font-bold text-black">{heading}</p>
        <p className="flex gap-[7px] text-[15px] text-[#8a8a8d]">
          {date && <span className="shrink-0 text-[13px] leading-[22px]">{date}</span>}
          <span className="truncate">{content}</span>
        </p>
      </div>
      {image && <img src={image} alt="" className="size-8 shrink-0 rounded-[6px] border-[0.5px] border-[#0000001f] object-cover" />}
    </div>
  )
}
