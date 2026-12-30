import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { WindowControls } from '../atoms/WindowControls'

export type WindowProps = Omit<ComponentPropsWithoutRef<'section'>, 'title'> & {
  heading: string
  icon?: ReactNode
  actions?: ReactNode
  onClose?: () => void
  onMinimize?: () => void
}

/** La coque d'une fenêtre : deux pastilles, titre centré, verre, rayon 22. */
export function Window({ heading, icon, actions, onClose, onMinimize, className = '', children, ...props }: WindowProps) {
  return (
    <section aria-label={heading} className={`flex w-full max-w-[420px] flex-col rounded-[22px] border border-(--color-glass-edge) bg-(--color-glass-window) font-sans text-(--color-fg) shadow-[0_2px_10px_#00000024,0_30px_70px_-20px_#0000008c] backdrop-blur-[24px] ${className}`} {...props}>
      <div className="relative flex h-11 items-center justify-center px-16">
        <WindowControls buttons={2} onClose={onClose} onMinimize={onMinimize} className="absolute left-4" />
        <p className="flex min-w-0 items-center gap-1.5 text-[14px] leading-[1.3] font-semibold">
          {icon}
          <span className="truncate">{heading}</span>
        </p>
      </div>
      <div className="px-5 pb-5">
        {children}
        {actions && <div className="mt-7 flex justify-end gap-[10px]">{actions}</div>}
      </div>
    </section>
  )
}
