import type { ComponentPropsWithoutRef } from 'react'

export type CheckboxPillProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'> & { label: string }

/** Case à cocher compacte, avec son libellé. Le contrôle natif reprend le dessin macOS de la maquette. */
export function CheckboxPill({ label, className = '', ...props }: CheckboxPillProps) {
  return (
    <label className={`inline-flex cursor-pointer items-center gap-[6px] font-sans text-[13px] leading-4 text-(--color-fg) ${className}`}>
      <input type="checkbox" className="size-[14px] accent-black" {...props} />
      {label}
    </label>
  )
}
