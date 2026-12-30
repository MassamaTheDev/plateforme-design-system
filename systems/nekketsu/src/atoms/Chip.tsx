import type { ComponentPropsWithoutRef } from 'react'
import spark from '../assets/spark.svg'

const outlined = 'rounded-full border border-(--color-card-edge) bg-(--color-chip) px-[10px] py-[5px] text-(--color-fg-soft)'
const kinds = {
  pill: outlined,
  icon: `gap-[6px] ${outlined}`,
  filter: 'rounded-[8px] bg-(--color-tint-2) px-[10px] py-[3px] text-(--color-fg)',
  'filter active': 'rounded-[8px] bg-(--color-fg) px-[10px] py-[3px] text-(--color-solid)',
  'project type': 'rounded-[4px] bg-(--color-sun) px-2 py-1 font-semibold text-(--color-ink)',
  caption: 'rounded-[4px] bg-(--color-window) px-3 py-[5px] text-(--color-ink)',
}

export type ChipProps = ComponentPropsWithoutRef<'span'> & { kind?: keyof typeof kinds }

/** Une étiquette, pas un bouton : elle n'a pas d'action. */
export function Chip({ kind = 'pill', className = '', children, ...props }: ChipProps) {
  return (
    <span className={`inline-flex items-center font-sans text-[14px] leading-[1.4] whitespace-nowrap ${kinds[kind]} ${className}`} {...props}>
      {kind === 'icon' && <img src={spark} alt="" className="size-[14px] light:invert" />}
      {children}
    </span>
  )
}
