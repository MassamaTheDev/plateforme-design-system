import { Button } from '../atoms/Button'
import { Mascot, type MascotExpression } from '../atoms/Mascot'
import type { Action } from '../blocs/CtaActions'

export type StateMessageProps = {
  /** Titre. */
  title: string
  /** Texte principal. */
  text: string
  /** Bouton d'action (libellé, puis href ou onClick). */
  action?: Action
  /** Expression de la mascotte. */
  mascot?: MascotExpression
}

/** État vide, page introuvable ou fin de parcours : la mascotte, une phrase et une sortie. */
export function StateMessage({ title, text, action, mascot = 'impassible' }: StateMessageProps) {
  return (
    <section className="flex w-full max-w-[560px] flex-col items-center gap-lg rounded-xl border border-neutral-200 bg-surface p-lg text-center desktop:p-2xl">
      <Mascot expression={mascot} size={112} />
      <div className="flex flex-col gap-sm">
        <h2 className="type-h3">{title}</h2>
        <p className="type-body">{text}</p>
      </div>
      {action && (
        <Button size="xl" variant={action.variant} href={action.href} onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </section>
  )
}
