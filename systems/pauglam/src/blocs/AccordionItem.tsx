import type { ReactNode } from 'react'
import { cx } from '../cx'
import { Icon } from '../atoms/Icon'

export type AccordionItemProps = {
  /** Ligne toujours visible. */
  question: string
  /** Réponse dépliée. */
  children: ReactNode
  /** lines : filet dessous. text : titre seul. bars : carte bordée. */
  look?: 'lines' | 'text' | 'bars'
  /** Ouvert au chargement. */
  defaultOpen?: boolean
  /** Nom commun à plusieurs éléments : en ouvrir un ferme les autres. */
  group?: string
}

const looks = {
  lines: 'border-b border-default px-sm hover:bg-cream-soft',
  text: '',
  bars: 'rounded-md border border-default bg-surface px-md hover:bg-neutral-50 open:border-focus open:bg-pink-light open:ring-1 open:ring-pink-bubblegum',
}

/** Question et réponse dépliable. Repose sur la balise native <details> : aucun état React. */
export function AccordionItem({ question, children, look = 'lines', defaultOpen, group }: AccordionItemProps) {
  return (
    <details name={group} open={defaultOpen} className={cx('group transition-colors', looks[look])}>
      <summary
        className={cx(
          'flex list-none items-center gap-md rounded-xs py-md [&::-webkit-details-marker]:hidden',
          look === 'text' ? 'type-h3 hover:text-link' : 'type-strong',
        )}
      >
        <span className="flex-1">{question}</span>
        {look === 'text' ? (
          <Icon name="chevron-down" className="transition-transform group-open:rotate-180" />
        ) : (
          <span
            className={cx(
              'inline-flex size-6 shrink-0 items-center justify-center rounded-full',
              look === 'bars' && 'size-8 bg-teal-mint group-open:bg-brand',
            )}
          >
            <Icon name="plus" size={look === 'bars' ? 20 : 24} className="group-open:hidden" />
            <Icon name="minus" size={look === 'bars' ? 20 : 24} className="hidden group-open:block" />
          </span>
        )}
      </summary>
      <div className="type-body -mt-sm pb-md">{children}</div>
    </details>
  )
}
