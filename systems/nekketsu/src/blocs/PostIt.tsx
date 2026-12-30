import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Glyph, type GlyphName } from '../atoms/Glyph'
import pin from '../assets/cards/pin.svg'

export type PostItProps = ComponentPropsWithoutRef<'div'> & {
  tone?: 'note' | 'blue'
  heading?: string
  rows?: { glyph: GlyphName; title: string; text: ReactNode }[]
}

/** Un objet papier : il garde la même couleur dans les deux modes. */
export function PostIt({ tone = 'note', heading, rows, className = '', children, ...props }: PostItProps) {
  return (
    <div className={`relative flex w-full flex-col items-start gap-[11px] px-5 pt-9 pb-5 font-sans text-(--color-ink) shadow-[0_14px_30px_-14px_#00000059] ${tone === 'note' ? 'max-w-[512px] bg-(--color-note)' : 'max-w-[304px] bg-(--color-tint-blue)'} ${className}`} {...props}>
      <img src={pin} alt="" className="absolute top-[11px] left-3 w-6 max-w-none" />
      {heading && <p className="text-[18px] leading-[1.3] font-bold">{heading}</p>}
      {children && <div className="text-[17px] leading-[1.4] font-medium">{children}</div>}
      {rows?.map((r) => (
        <div key={r.title} className="flex gap-[10px] text-[15px]">
          <Glyph name={r.glyph} className="size-5" />
          <div>
            <p className="leading-[1.3] font-semibold">{r.title}</p>
            <p className="leading-[1.4]">{r.text}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
