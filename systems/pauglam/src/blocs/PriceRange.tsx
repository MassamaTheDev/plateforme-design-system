import { cx } from '../cx'
import { Field, InputUnit } from './Field'

export type PriceRangeProps = {
  /** [minimum, maximum] en euros. */
  value: [number, number]
  /** Reçoit la nouvelle fourchette. */
  onChange: (value: [number, number]) => void
  /** Borne basse des curseurs. */
  min?: number
  /** Borne haute des curseurs. */
  max?: number
  /** Titre du groupe. */
  title?: string
  className?: string
}

/** Fourchette de prix : deux curseurs et deux champs, toujours synchronisés. */
export function PriceRange({ value, onChange, min = 0, max = 100, title = 'Prix', className }: PriceRangeProps) {
  const [low, high] = value
  const invalid = low > high
  const position = (n: number) => {
    const percent = Math.min(100, Math.max(0, ((n - min) / (max - min)) * 100))
    return `calc(${percent}% + ${14 - percent * 0.28}px)`
  }
  const update = (index: 0 | 1, n: number) => {
    if (!Number.isNaN(n)) onChange(index === 0 ? [n, high] : [low, n])
  }
  const [start, end] = invalid ? [high, low] : [low, high]
  return (
    <fieldset className={cx('w-full', className)}>
      <legend className="sr-only">{title}</legend>
      <div aria-hidden className="mb-md flex justify-between">
        <span className="type-strong">{title}</span>
        <span className="type-body">
          {low} € – {high} €
        </span>
      </div>
      <div className="relative h-7">
        <span aria-hidden className="absolute inset-x-0 top-[10px] h-2 rounded-full bg-pink-light" />
        <span
          aria-hidden
          className="absolute top-[10px] h-2 rounded-full bg-brand"
          style={{ left: position(start), right: `calc(100% - ${position(end)})` }}
        />
        {/* Les deux curseurs se superposent : seuls les pouces reçoivent la souris. */}
        <input
          type="range"
          aria-label={`${title} minimum`}
          aria-valuetext={`${low} €`}
          min={min}
          max={max}
          value={low}
          onChange={(event) => update(0, Math.min(event.target.valueAsNumber, high))}
          className={cx('pg-range pointer-events-none absolute inset-0 rounded-full', low > (min + max) / 2 && 'z-10')}
        />
        <input
          type="range"
          aria-label={`${title} maximum`}
          aria-valuetext={`${high} €`}
          min={min}
          max={max}
          value={high}
          onChange={(event) => update(1, Math.max(event.target.valueAsNumber, low))}
          className="pg-range pointer-events-none absolute inset-0 rounded-full"
        />
      </div>
      <div className="mt-7 flex items-center gap-sm">
        <Field
          label="Min" type="number" inputMode="numeric" min={min} max={max} value={low} trailing={<InputUnit>€</InputUnit>}
          aria-invalid={invalid || undefined}
          onChange={(event) => update(0, event.target.valueAsNumber)}
        />
        <span aria-hidden>–</span>
        <Field
          label="Max" type="number" inputMode="numeric" min={min} max={max} value={high} trailing={<InputUnit>€</InputUnit>}
          aria-invalid={invalid || undefined}
          onChange={(event) => update(1, event.target.valueAsNumber)}
        />
      </div>
      {invalid && (
        <p role="alert" className="type-small mt-md text-error">
          Le minimum doit être inférieur au maximum
        </p>
      )}
    </fieldset>
  )
}
