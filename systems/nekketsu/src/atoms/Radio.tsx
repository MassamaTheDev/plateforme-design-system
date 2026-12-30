import type { ComponentPropsWithoutRef } from 'react'

export type RadioProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'> & { label: string }

/** Bouton radio, avec son libellé. Le contrôle natif reprend le dessin macOS de la maquette. */
export function Radio({ label, className = '', ...props }: RadioProps) {
  return (
    <label className={`inline-flex cursor-pointer items-center gap-[6px] font-sans text-[13px] leading-4 text-(--color-fg) ${className}`}>
      <input type="radio" className="size-4 accent-black" {...props} />
      {label}
    </label>
  )
}
