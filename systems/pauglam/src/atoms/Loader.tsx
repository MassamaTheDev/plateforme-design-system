import { cx } from '../cx'

export type LoaderProps = {
  /** « arc » : attente de page. « pill » : attente dans un bouton ou une petite zone. */
  type?: 'arc' | 'pill'
  /** Taille en pixels. */
  size?: number
  /** Texte lu par les lecteurs d'écran. Une chaîne vide le rend décoratif. */
  label?: string
  className?: string
}

const pillLines = [
  'M115 67V38', 'M162 68L169 61', 'M172 115H192', 'M156 156L169 169',
  'M115 192V172', 'M61 169L74 156', 'M38 115H67', 'M61 61L81 81',
]

/** Indicateur d'attente. */
export function Loader({ type = 'arc', size = 48, label = 'Chargement', className }: LoaderProps) {
  const a11y = label ? { role: 'status', 'aria-label': label } : { 'aria-hidden': true }
  return (
    <span {...a11y} className={cx('inline-flex shrink-0', type === 'pill' && !className && 'text-teal-mint', className)}>
      {type === 'arc' ? (
        <svg width={size} height={size} viewBox="0 0 250 250" fill="none" className="animate-[pg-steps_1s_linear_infinite]">
          <circle cx="125" cy="125" r="90" stroke="currentColor" strokeWidth="2" />
          <path d="M56 183a90 90 0 0 0 144-8" stroke="currentColor" strokeWidth="28" strokeLinecap="round" />
        </svg>
      ) : (
        <svg width={size} height={size} viewBox="28 28 174 174" fill="none" className="animate-[pg-steps_1s_steps(8)_infinite]">
          {pillLines.map((d) => (
            <path key={d} d={d} stroke="currentColor" strokeWidth="13" strokeLinecap="round" />
          ))}
        </svg>
      )}
    </span>
  )
}
