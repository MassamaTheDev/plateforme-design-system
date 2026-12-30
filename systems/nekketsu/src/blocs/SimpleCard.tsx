import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Glyph, type GlyphName } from '../atoms/Glyph'

export type SimpleCardProps = Omit<ComponentPropsWithoutRef<'section'>, 'title'> & {
  chip?: string
  glyph?: GlyphName
  heading?: ReactNode
  onExpand?: () => void
}

/** Carte de la version simple : elle s'étire en largeur. */
export function SimpleCard({ chip, glyph = 'spark', heading, onExpand, className = '', children, ...props }: SimpleCardProps) {
  return (
    <section className={`flex w-full max-w-[400px] flex-col gap-[14px] overflow-hidden rounded-[22px] border border-(--color-card-edge) bg-(--color-card) p-6 font-sans text-(--color-fg) ${className}`} {...props}>
      {(chip || onExpand) && (
        <div className="flex items-center justify-between">
          {chip && (
            <span className="inline-flex items-center gap-[6px] rounded-full border border-(--color-card-edge) bg-(--color-chip) px-[10px] py-[5px] text-[14px] leading-[1.4] text-(--color-fg-soft)">
              <Glyph name={glyph} className="size-[14px]" />
              {chip}
            </span>
          )}
          {onExpand && (
            <button type="button" aria-label={`Open ${chip ?? 'card'}`} onClick={onExpand} className="ml-auto cursor-pointer rounded-[4px] p-1 focus-visible:outline-2 focus-visible:outline-(--color-action)">
              <Glyph name="expand" />
            </button>
          )}
        </div>
      )}
      {heading && <h3 className="text-[24px] leading-[1.2] tracking-[-0.02em]">{heading}</h3>}
      {children}
    </section>
  )
}
