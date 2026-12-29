import type { ComponentPropsWithRef } from 'react'
import { cx } from '../cx'

export type RangeProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'value' | 'onChange'> & {
  /** Valeur actuelle. */
  value: number
  /** Reçoit la nouvelle valeur. */
  onChange: (value: number) => void
  /** Intitulé lu par les lecteurs d'écran. */
  label: string
  /** Valeur minimale. */
  min?: number
  /** Valeur maximale. */
  max?: number
  /** Repères affichés sous la piste, répartis à distance égale. */
  marks?: string[]
  /** Met en forme la valeur dans la bulle et à la lecture d'écran. */
  format?: (value: number) => string
}

/** Curseur à une valeur. La bulle s'affiche pendant le glissement et au focus clavier. */
export function Range({ value, onChange, label, min = 0, max = 100, marks, format = String, className, ...rest }: RangeProps) {
  const percent = ((value - min) / (max - min)) * 100
  // Le centre du pouce (28 px) va de 14 px à 100 % - 14 px.
  const center = `calc(${percent}% + ${14 - percent * 0.28}px)`
  return (
    <div className={cx('w-full', className)}>
      <div className="group relative h-7">
        <span aria-hidden className="absolute inset-x-0 top-[10px] h-2 rounded-full bg-pink-light" />
        <span aria-hidden className="absolute top-[10px] left-0 h-2 rounded-full bg-brand" style={{ width: center }} />
        <input
          type="range"
          aria-label={label}
          aria-valuetext={format(value)}
          min={min}
          max={max}
          value={value}
          onChange={(event) => onChange(event.target.valueAsNumber)}
          className="pg-range absolute inset-0 rounded-full"
          {...rest}
        />
        <span
          aria-hidden
          style={{ left: center }}
          className="type-small pointer-events-none absolute -top-9 hidden min-h-7 -translate-x-1/2 items-center rounded-full bg-inverse px-3 whitespace-nowrap text-inverse group-active:flex group-has-focus-visible:flex"
        >
          {format(value)}
        </span>
      </div>
      {marks && (
        <div aria-hidden className="type-small mt-sm flex justify-between">
          {marks.map((mark) => (
            <span key={mark}>{mark}</span>
          ))}
        </div>
      )}
    </div>
  )
}
