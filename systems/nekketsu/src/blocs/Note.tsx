import type { ComponentPropsWithoutRef } from 'react'

export type NoteProps = Omit<ComponentPropsWithoutRef<'button'>, 'title'> & { heading: string; preview: string; selected?: boolean }

/** Ligne de la liste des notes. */
export function Note({ heading, preview, selected = false, className = '', ...props }: NoteProps) {
  return (
    <button type="button" aria-current={selected || undefined} className={`flex w-[223px] cursor-pointer flex-col gap-1 rounded-[12px] px-4 py-[14px] text-left font-sans focus-visible:outline-2 focus-visible:outline-(--color-action) ${selected ? 'bg-(--color-note) text-(--color-ink)' : 'text-(--color-fg) hover:bg-(--color-tint-1)'} ${className}`} {...props}>
      <span className="w-full truncate text-[15px] leading-[1.3] font-semibold tracking-[-0.01em]">{heading}</span>
      <span className={`w-full truncate text-[14px] leading-[1.4] ${selected ? 'text-(--color-ink-soft)' : 'text-(--color-fg-soft)'}`}>{preview}</span>
    </button>
  )
}
