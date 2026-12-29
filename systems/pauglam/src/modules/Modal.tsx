import { useEffect, useId, useRef, type ReactNode } from 'react'
import { Icon } from '../atoms/Icon'
import { Mascot, type MascotExpression } from '../atoms/Mascot'
import { CtaActions, type Action } from '../blocs/CtaActions'

export type ModalProps = {
  /** La fenêtre est-elle ouverte ? */
  open: boolean
  /** Appelée par la croix, la touche Échap et le clic sur le fond. */
  onClose: () => void
  /** Titre. */
  title: string
  /** Contenu sous le titre. */
  children: ReactNode
  /** Une ou deux actions (voir CtaActions). */
  actions?: Action[]
  /** Expression de la mascotte. */
  mascot?: MascotExpression
}

/** Fenêtre modale. Au centre sur desktop, en panneau du bas sur mobile. */
export function Modal({ open, onClose, title, children, actions, mascot }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  // useEffect synchronise React avec la balise <dialog>, qui ne s'ouvre que par une méthode du navigateur.
  // showModal() gère seule le focus, la touche Échap et le blocage de la page derrière.
  useEffect(() => {
    if (open) dialog.current?.showModal()
    else dialog.current?.close()
  }, [open])

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => event.target === dialog.current && onClose()}
      className="mx-auto mt-auto mb-0 w-full max-w-full rounded-t-xl bg-surface text-primary shadow-lg backdrop:bg-night-blue/50 desktop:my-auto desktop:max-w-[var(--block-modal-width)] desktop:rounded-xl"
    >
      <div className="relative flex flex-col items-center gap-lg p-[var(--block-modal-padding)] text-center">
        <span aria-hidden className="h-1 w-10 rounded-full bg-brand desktop:hidden" />
        {mascot && <Mascot expression={mascot} />}
        <div className="flex flex-col gap-sm">
          <h2 id={titleId} className="type-h3">
            {title}
          </h2>
          <div className="type-body">{children}</div>
        </div>
        {actions && <CtaActions actions={actions} layout="row-center" size="l" />}
        <button type="button" aria-label="Fermer" onClick={onClose} className="absolute top-1 right-1 inline-flex size-11 items-center justify-center rounded-full hover:bg-pink-light">
          <Icon name="close" />
        </button>
      </div>
    </dialog>
  )
}
