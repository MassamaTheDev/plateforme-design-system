import type { ComponentPropsWithoutRef } from 'react'

export type FactProps = ComponentPropsWithoutRef<'div'> & { figure: string; label: string }

/** Chiffre clé de la page About. */
export function Fact({ figure, label, className = '', ...props }: FactProps) {
  return (
    <div className={`w-[163px] rounded-[16px] border border-(--color-line) bg-(--color-tint-1) px-4 py-3 font-sans ${className}`} {...props}>
      <p className="text-[30px] leading-[1.2] font-black tracking-[-0.025em] text-(--color-fg)">{figure}</p>
      <p className="text-[14px] leading-[1.4] text-(--color-fg-soft)">{label}</p>
    </div>
  )
}
