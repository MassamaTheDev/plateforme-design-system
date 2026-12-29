import { Icon } from '../atoms/Icon'
import { Mascot, type MascotExpression } from '../atoms/Mascot'
import { CtaActions, type Action } from '../blocs/CtaActions'

export type PopupProps = {
  /** Titre. */
  title: string
  /** Texte principal. */
  text: string
  /** Une ou deux actions (voir CtaActions). */
  actions: Action[]
  /** Fermeture. */
  onClose: () => void
  /** Expression de la mascotte. */
  mascot?: MascotExpression
}

/** Encart d'information qui ne bloque pas la page. Le parent choisit sa place (coin de l'écran...). */
export function Popup({ title, text, actions, onClose, mascot = 'paniquee' }: PopupProps) {
  return (
    <section role="status" className="relative grid w-full max-w-[460px] grid-cols-[64px_1fr] gap-md rounded-lg border border-default bg-surface p-lg shadow-md">
      <Mascot expression={mascot} size={64} />
      <div className="flex flex-col gap-xs pr-lg">
        <h2 className="type-strong">{title}</h2>
        <p className="type-small">{text}</p>
      </div>
      <CtaActions actions={actions} size="xs" inline className="col-span-2 desktop:col-span-1 desktop:col-start-2" />
      <button type="button" aria-label="Fermer" onClick={onClose} className="absolute top-0 right-0 inline-flex size-11 items-center justify-center rounded-full">
        <Icon name="close" size={20} />
      </button>
    </section>
  )
}
