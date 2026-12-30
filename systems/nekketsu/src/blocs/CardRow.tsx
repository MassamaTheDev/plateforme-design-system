import type { ComponentPropsWithoutRef } from 'react'

export type CardRowProps = Omit<ComponentPropsWithoutRef<'div'>, 'title'> & { heading: string; text: string }

/** Ligne à l'intérieur d'une carte : un intitulé et sa période. */
export function CardRow({ heading, text, className = '', ...props }: CardRowProps) {
  return (
    <div className={`flex w-full flex-col gap-0.5 rounded-[12px] border border-(--color-card-edge) bg-(--color-chip) px-4 py-[13px] font-sans text-[14px] ${className}`} {...props}>
      <p className="leading-[1.3] font-semibold text-(--color-fg)">{heading}</p>
      <p className="leading-[1.4] text-(--color-fg-soft)">{text}</p>
    </div>
  )
}
