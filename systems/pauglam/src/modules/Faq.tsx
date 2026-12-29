import { useId } from 'react'
import { Button } from '../atoms/Button'
import { AccordionItem } from '../blocs/AccordionItem'

export type FaqProps = {
  /** Questions et réponses, dans l'ordre. */
  items: { question: string; answer: string }[]
  /** Titre. */
  title?: string
  /** Phrase sous le titre. */
  subtitle?: string
  /** Position de la question ouverte au départ (0 pour la première). */
  defaultOpen?: number
  /** Adresse de la page contact. */
  contactHref: string
}

/** Questions fréquentes. Ouvrir une question referme la précédente. */
export function Faq({ items, title = 'Questions fréquentes', subtitle, defaultOpen, contactHref }: FaqProps) {
  const group = useId()
  return (
    <section className="flex w-full max-w-[960px] flex-col gap-lg bg-page px-md py-xl desktop:gap-xl desktop:px-10">
      <div className="flex flex-col gap-xs">
        <h2 className="type-h3 desktop:type-h2">{title}</h2>
        {subtitle && <p className="type-body">{subtitle}</p>}
      </div>
      <div className="flex flex-col gap-sm">
        {items.map((item, i) => (
          <AccordionItem key={item.question} look="bars" group={group} question={item.question} defaultOpen={i === defaultOpen}>
            {item.answer}
          </AccordionItem>
        ))}
      </div>
      <div className="flex flex-col items-start gap-md desktop:flex-row desktop:items-center">
        <p className="type-body">Une autre question ?</p>
        <Button size="xs" variant="secondary" href={contactHref}>
          Nous contacter
        </Button>
      </div>
    </section>
  )
}
