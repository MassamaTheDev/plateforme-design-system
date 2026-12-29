import { useId, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cx } from '../cx'

export type TabsProps = {
  /** Intitulé du groupe d'onglets, pour la lecture d'écran. */
  label: string
  /** Onglets, avec un id unique, un intitulé, un compteur facultatif et leur contenu. */
  items: { id: string; label: string; count?: number; content: ReactNode }[]
  /** Onglet ouvert au départ. Par défaut, le premier. */
  defaultTab?: string
  className?: string
}

/** Onglets. Flèches gauche et droite pour passer de l'un à l'autre. */
export function Tabs({ label, items, defaultTab, className }: TabsProps) {
  const baseId = useId()
  const [current, setCurrent] = useState(defaultTab ?? items[0].id)

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (items.findIndex((item) => item.id === current) + step + items.length) % items.length
    setCurrent(items[next].id)
    ;(event.currentTarget.parentElement?.children[next] as HTMLElement).focus()
  }

  return (
    <div className={className}>
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-xs border-b border-neutral-300 desktop:gap-lg">
        {items.map((item) => {
          const active = item.id === current
          return (
            <button
              key={item.id}
              id={`${baseId}-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setCurrent(item.id)}
              onKeyDown={onKeyDown}
              className="type-strong group flex flex-col gap-sm rounded-t-xs px-sm pt-sm desktop:px-md"
            >
              <span className="flex items-center gap-xs">
                {item.label}
                {item.count !== undefined && (
                  <span className={cx('type-small inline-flex min-h-6 items-center rounded-full px-[6px]', active ? 'bg-pink-light' : 'bg-neutral-200')}>{item.count}</span>
                )}
              </span>
              <span aria-hidden className={cx('h-[3px] rounded-full', active ? 'bg-brand' : 'group-hover:bg-neutral-300')} />
            </button>
          )
        })}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          id={`${baseId}-panel-${item.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${item.id}`}
          hidden={item.id !== current}
          tabIndex={0}
          className="type-body rounded-xs py-lg"
        >
          {item.content}
        </div>
      ))}
    </div>
  )
}
