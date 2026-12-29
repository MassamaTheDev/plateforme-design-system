import type { ComponentPropsWithRef } from 'react'
import { cx } from '../cx'
import { Icon } from './Icon'

export type CommentButtonProps = Omit<ComponentPropsWithRef<'button'>, 'children'> & {
  /** Étape de l'envoi. Le composant parent la fait avancer. */
  status?: 'idle' | 'sending' | 'done'
  /** Texte au repos. */
  label?: string
  /** Texte une fois l'envoi terminé. */
  doneLabel?: string
}

/** Bouton d'envoi de commentaire : la barre rose se remplit, puis le texte change. */
export function CommentButton({ status = 'idle', label = 'Commenter', doneLabel = 'Envoyé', className, ...rest }: CommentButtonProps) {
  const busy = status !== 'idle'
  return (
    <button
      type="submit"
      disabled={busy}
      className={cx(
        'relative inline-flex min-h-14 min-w-40 items-center justify-center gap-sm overflow-hidden rounded-sm bg-teal-mint px-lg text-primary',
        'type-button [--button-size:var(--font-size-button-lg)] [--button-style:italic]',
        'lip-none [--lip-color:var(--brand-pink-bubblegum)] [--lip:4px] enabled:hover:lip enabled:active:opacity-80',
        className,
      )}
      {...rest}
    >
      <span
        aria-hidden
        className={cx('absolute inset-0 origin-left bg-brand transition-transform duration-700', busy ? 'scale-x-100' : 'scale-x-0')}
      />
      <Icon
        name="send"
        className={cx('relative transition-transform duration-700', status === 'sending' && 'translate-x-40', status === 'done' && 'hidden')}
      />
      <span className="relative" aria-live="polite">
        {status === 'done' ? doneLabel : label}
      </span>
    </button>
  )
}
