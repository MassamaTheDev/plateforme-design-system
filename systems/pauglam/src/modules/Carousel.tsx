import { Children, useRef, useState, type ReactNode } from 'react'
import { cx } from '../cx'
import { Icon } from '../atoms/Icon'

export type CarouselProps = {
  /** Ce que contient le carrousel, par exemple « Avis clients ». */
  label: string
  /** Une carte par enfant. */
  children: ReactNode
  /** Largeur d'une carte en pixels. Sur un petit écran, elle se limite à 88 % pour laisser voir la suivante. */
  cardWidth?: number
  className?: string
}

const arrow =
  'hidden size-12 shrink-0 items-center justify-center rounded-full border border-default bg-surface transition-colors enabled:hover:bg-pink-light disabled:opacity-40 desktop:inline-flex'

/** Défilement horizontal natif, avec flèches sur desktop et points de position. */
export function Carousel({ label, children, cardWidth = 320, className }: CarouselProps) {
  const track = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)
  const [atEnd, setAtEnd] = useState(false)
  const cards = Children.toArray(children)

  const goTo = (i: number) => {
    const card = track.current?.children[i] as HTMLElement | undefined
    track.current?.scrollTo({ left: (card?.offsetLeft ?? 0) - track.current.offsetLeft, behavior: 'smooth' })
  }
  const onScroll = () => {
    const el = track.current
    const first = el?.children[0] as HTMLElement | undefined
    const second = el?.children[1] as HTMLElement | undefined
    if (!el || !first || !second) return
    setIndex(Math.round(el.scrollLeft / (second.offsetLeft - first.offsetLeft)))
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2)
  }

  return (
    <section aria-label={label} className={cx('flex w-full flex-col items-center gap-lg', className)}>
      <div className="flex w-full items-center gap-lg">
        <button type="button" aria-label="Précédent" className={arrow} disabled={index === 0} onClick={() => goTo(index - 1)}>
          <Icon name="chevrons-left" />
        </button>
        <ul
          ref={track}
          tabIndex={0}
          aria-label={label}
          onScroll={onScroll}
          className="scrollbar-none flex min-w-0 flex-1 snap-x snap-mandatory gap-md overflow-x-auto rounded-xs py-2xs desktop:gap-xl"
        >
          {cards.map((card, i) => (
            <li key={i} style={{ width: `min(88%, ${cardWidth}px)` }} className="flex shrink-0 snap-start">
              {card}
            </li>
          ))}
        </ul>
        <button type="button" aria-label="Suivant" className={arrow} disabled={atEnd} onClick={() => goTo(index + 1)}>
          <Icon name="chevrons-right" />
        </button>
      </div>
      <div className="flex gap-xs">
        {cards.map((_, i) => (
          <button key={i} type="button" aria-label={`Aller à l'élément ${i + 1}`} aria-current={i === index || undefined} onClick={() => goTo(i)} className="group inline-flex min-h-6 min-w-6 items-center justify-center rounded-full">
            <span className={cx('h-2 rounded-full transition-all', i === index ? 'w-6 bg-brand' : 'w-2 bg-neutral-300 group-hover:bg-neutral-500')} />
          </button>
        ))}
      </div>
    </section>
  )
}
