import type { ComponentPropsWithoutRef } from 'react'
import { Button } from '../atoms/Button'

export type OpenToWorkProps = Omit<ComponentPropsWithoutRef<'div'>, 'role'> & {
  avatar: string
  status?: string
  role: string
  text: string
  cta: string
  onCta?: () => void
}

/** Widget du bureau : il s'ouvre au survol, au toucher et au clavier. */
export function OpenToWork({ avatar, status = 'Open to work', role, text, cta, onCta, className = '', ...props }: OpenToWorkProps) {
  return (
    <div tabIndex={0} className={`group w-[240px] rounded-[22px] border border-(--color-glass-edge) bg-(--color-glass-window) p-[10px] font-sans shadow-[0_2px_10px_#00000024,0_30px_70px_-20px_#0000008c] outline-offset-2 backdrop-blur-[24px] focus-visible:outline-2 focus-visible:outline-(--color-action) ${className}`} {...props}>
      <div className="flex items-center gap-3">
        <img src={avatar} alt="" className="size-12 rounded-full object-cover" />
        <div className="flex flex-col gap-0.5">
          <p className="flex items-center gap-2 text-[14px] leading-[1.4] text-(--color-fg-soft)">
            <span className="size-[10px] rounded-full bg-(--color-online)" />
            {status}
          </p>
          <p className="text-[16px] leading-[1.3] font-semibold tracking-[-0.01em] text-(--color-fg)">{role}</p>
        </div>
      </div>
      <div className="invisible grid grid-rows-[0fr] opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100 group-hover:visible group-hover:grid-rows-[1fr] group-hover:opacity-100 motion-reduce:transition-none">
        <div className="overflow-hidden">
          <p className="px-1 pt-[10px] text-[14px] leading-[1.4] text-(--color-fg)">{text}</p>
          <div className="px-1 pt-3 pb-0.5">
            <Button className="w-full" onClick={onCta}>{cta}</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
