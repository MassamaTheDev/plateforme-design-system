import type { ReactNode } from 'react'
import { cx } from '../cx'
import { Icon } from '../atoms/Icon'

const looks = {
  success: { icon: 'check-circle', color: 'text-teal-mint' },
  error: { icon: 'danger-circle', color: 'text-pink-bubblegum' },
  info: { icon: 'info-circle', color: 'text-white' },
} as const

export type ToastProps = {
  /** Choisit l'icône. Une erreur est annoncée tout de suite aux lecteurs d'écran. */
  type?: keyof typeof looks
  /** Message. */
  children: ReactNode
  /** Action facultative à droite du message. */
  action?: { label: string; onClick: () => void }
  className?: string
}

/** Message bref après une action. Il est annoncé aux lecteurs d'écran. */
export function Toast({ type = 'success', children, action, className }: ToastProps) {
  const { icon, color } = looks[type]
  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className={cx(
        'type-strong flex min-h-[var(--block-toast-height)] w-full max-w-[440px] items-center gap-sm rounded-md bg-inverse px-[var(--block-toast-padding-x)] py-xs text-inverse',
        className,
      )}
    >
      <Icon name={icon} className={color} />
      <span className="flex-1">{children}</span>
      {action && (
        <button type="button" onClick={action.onClick} className="rounded-xs whitespace-nowrap underline-offset-4 hover:underline">
          {action.label}
        </button>
      )}
    </div>
  )
}
