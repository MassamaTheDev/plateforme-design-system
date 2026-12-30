import type { ComponentPropsWithoutRef } from 'react'
import expand from '../assets/expand.svg'
import external from '../assets/external.svg'
import mail from '../assets/mail.svg'

const kinds = {
  primary: 'rounded-[12px] bg-(--color-fg) px-[18px] py-[9px] text-(--color-solid)',
  soft: 'rounded-[12px] bg-(--color-tint-2) px-[18px] py-[9px] text-(--color-fg)',
  action: 'rounded-[10px] bg-(--color-action) px-3 py-2 text-(--color-window)',
  light: 'rounded-[10px] bg-(--color-window) px-[14px] py-[9px] text-(--color-ink)',
  outline: 'rounded-[12px] border border-(--color-card-edge) bg-(--color-chip) px-[18px] py-[9px] text-(--color-fg)',
}

export type ButtonProps = ComponentPropsWithoutRef<'button'> & { kind?: keyof typeof kinds }

export function Button({ kind = 'primary', className = '', children, type = 'button', ...props }: ButtonProps) {
  return (
    <button type={type} className={`inline-flex cursor-pointer items-center justify-center gap-2 font-sans text-[14px] leading-[1.3] font-semibold whitespace-nowrap disabled:cursor-default disabled:opacity-50 outline-offset-2 focus-visible:outline-2 focus-visible:outline-(--color-action) ${kinds[kind]} ${className}`} {...props}>
      {kind === 'light' && <img src={expand} alt="" className="size-[18px]" />}
      {kind === 'outline' && <img src={mail} alt="" className="size-[18px] light:invert" />}
      {children}
      {kind === 'action' && <img src={external} alt="" className="size-4" />}
    </button>
  )
}
