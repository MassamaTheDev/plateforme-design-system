import type { ComponentPropsWithoutRef } from 'react'
import reminders from '../assets/cards/reminders.svg'

export type NotificationProps = Omit<ComponentPropsWithoutRef<'div'>, 'title'> & {
  title: string
  text: string
  time?: string
  icon?: string
  action?: string
  onAction?: () => void
}

/** Au survol, au toucher ou au clavier, la carte glisse et montre son action. */
export function Notification({ title, text, time = 'now', icon = reminders, action = 'Reply', onAction, className = '', ...props }: NotificationProps) {
  return (
    <div tabIndex={0} className={`group relative h-[76px] w-full max-w-[336px] overflow-hidden rounded-[20px] font-sans shadow-[0_8px_32px_#00000033] outline-offset-2 backdrop-blur-[20px] focus-visible:outline-2 focus-visible:outline-(--color-action) ${className}`} {...props}>
      <button type="button" onClick={onAction} className="absolute inset-y-0 right-0 w-[88px] cursor-pointer bg-(--color-action) text-[14px] font-semibold text-white opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white light:bg-[#f6f6f6] light:text-black light:focus-visible:outline-(--color-action)">
        {action}
      </button>
      <div className="relative flex h-full items-center gap-3 rounded-[20px] border border-(--color-glass-edge) bg-(--color-notification) px-3 transition-transform duration-300 ease-out group-focus-within:-translate-x-[81px] group-hover:-translate-x-[81px] motion-reduce:transition-none">
        <img src={icon} alt="" className="size-11 shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="truncate text-[15px] leading-[1.3] font-semibold tracking-[-0.01em] text-(--color-fg)">{title}</p>
            <p className="shrink-0 text-[12px] leading-[1.2] text-(--color-fg-soft)">{time}</p>
          </div>
          <p className="truncate text-[14px] leading-[1.4] text-(--color-fg-soft)">{text}</p>
        </div>
      </div>
    </div>
  )
}
