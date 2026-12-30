import { useState } from 'react'
import { Notification, type NotificationProps } from './Notification'

export type NotificationStackProps = { items: NotificationProps[]; className?: string }

/** Pile fermée avec son compteur ; un clic l'ouvre. */
export function NotificationStack({ items, className = '' }: NotificationStackProps) {
  const [open, setOpen] = useState(false)
  if (!items.length) return null
  if (open)
    return (
      <div className={`flex w-full max-w-[336px] flex-col items-end gap-2 font-sans ${className}`}>
        {items.map((n) => (
          <Notification key={n.title} {...n} />
        ))}
        <button type="button" onClick={() => setOpen(false)} className="cursor-pointer rounded-full bg-(--color-tint-2) px-3 py-1 text-[12px] font-semibold text-(--color-fg) focus-visible:outline-2 focus-visible:outline-(--color-action)">
          Show less
        </button>
      </div>
    )
  const first = items[0]
  return (
    <button type="button" aria-expanded={false} aria-label={`${items.length} notifications. ${first.title}`} onClick={() => setOpen(true)} className={`group relative block w-full max-w-[336px] cursor-pointer pb-5 text-left font-sans focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-action) ${className}`}>
      {items.length > 2 && <span className="absolute inset-x-8 bottom-0 h-10 rounded-[20px] border border-(--color-glass-edge) bg-(--color-notification-back)" />}
      {items.length > 1 && <span className="absolute inset-x-4 bottom-2.5 h-10 rounded-[20px] border border-(--color-glass-edge) bg-(--color-notification-back) transition-transform group-hover:translate-y-1 motion-reduce:transition-none" />}
      <span className="pointer-events-none relative block" inert>
        <Notification {...first} tabIndex={-1} />
      </span>
      <span className="absolute -top-1.5 -left-1.5 flex size-5 items-center justify-center rounded-full bg-(--color-pin) text-[12px] font-semibold text-white">{items.length}</span>
    </button>
  )
}
