import type { ComponentPropsWithoutRef, ReactNode } from 'react'

export type DeskItemProps = ComponentPropsWithoutRef<'button'> & { name: string; selected?: boolean }

/** Cadre commun d'un projet et d'un dossier sur le bureau : repos, survol, sélectionné. */
export function DeskItem({ name, selected = false, className = '', children, ...props }: DeskItemProps & { children: ReactNode }) {
  return (
    <button type="button" aria-pressed={selected} className={`group flex w-24 cursor-pointer flex-col items-center gap-[6px] font-sans outline-none ${className}`} {...props}>
      <span className={`relative flex h-[66px] w-24 items-center justify-center rounded-[10px] group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-(--color-action) ${selected ? 'border-2 border-[#2363cbe6] bg-[#ffffff47]' : 'border border-transparent bg-[#ffffff1a] group-hover:border-[#ffffff66] group-hover:bg-[#ffffff38]'}`}>
        {children}
      </span>
      <span className={`w-full rounded-[5px] px-1 py-0.5 text-center text-[13px] leading-4 font-semibold ${selected ? 'bg-[#2363cb] text-white' : 'text-(--color-fg) [text-shadow:0_1px_3px_#00000040] light:[text-shadow:none]'}`}>{name}</span>
    </button>
  )
}

export type ProjectItemProps = DeskItemProps & { image: string }

export function ProjectItem({ image, ...props }: ProjectItemProps) {
  return (
    <DeskItem {...props}>
      <img src={image} alt="" className="h-[50px] w-20 rounded-[8px] border border-[#ffffff33] object-cover shadow-[0_3px_8px_#0000002e] transition-shadow group-hover:shadow-[0_6px_14px_#00000052]" />
    </DeskItem>
  )
}
