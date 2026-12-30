import type { ComponentPropsWithoutRef } from 'react'
import behance from '../assets/cards/behance.svg'

export type SafariLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'title'> & { heading: string; href: string; icon?: string }

/** Lien externe : toute la ligne est cliquable et ouvre un nouvel onglet. */
export function SafariLink({ heading, href, icon = behance, className = '', ...props }: SafariLinkProps) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`group flex h-12 w-full max-w-[338px] items-center gap-[10px] bg-white px-4 font-sans focus-visible:outline-2 focus-visible:outline-(--color-action) ${className}`} {...props}>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-semibold text-black">{heading}</span>
        <span className="block truncate text-[12px] text-[#8a8a8d] underline group-hover:text-black">{href.replace(/^https?:\/\//, '')}</span>
      </span>
      <img src={icon} alt="" className="size-12" />
    </a>
  )
}
