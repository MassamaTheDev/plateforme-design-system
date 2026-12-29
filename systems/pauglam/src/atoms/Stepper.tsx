import { cx } from '../cx'
import { Icon } from './Icon'

export type StepDotProps = {
  /** Numéro de l'étape. */
  number: number
  /** Faite, en cours ou à venir. */
  status?: 'done' | 'current' | 'upcoming'
}

const looks = {
  done: 'border-default bg-accent',
  current: 'border-default bg-brand',
  upcoming: 'border-neutral-300 bg-white text-neutral-800',
}

/** Pastille d'étape : faite, en cours ou à venir. */
export function StepDot({ number, status = 'upcoming' }: StepDotProps) {
  return (
    <span className={cx('type-button inline-flex size-[30px] shrink-0 items-center justify-center rounded-full border-2', looks[status])}>
      {status === 'done' ? <Icon name="check" size={20} label={`Étape ${number} terminée`} /> : number}
    </span>
  )
}

export type StepperProps = {
  /** Noms des étapes, dans l'ordre. */
  steps: string[]
  /** Étape en cours, à partir de 1. */
  current: number
  className?: string
}

/** Progression d'un parcours. Sur mobile, elle se résume à « Étape 2 sur 3 ». */
export function Stepper({ steps, current, className }: StepperProps) {
  return (
    <div className={className}>
      <p className="type-strong inline-flex min-h-11 items-center rounded-full border border-default bg-surface px-md desktop:hidden">
        Étape {current} sur {steps.length}
      </p>
      <ol className="hidden items-center gap-md desktop:flex">
        {steps.map((step, i) => {
          const status = i + 1 < current ? 'done' : i + 1 === current ? 'current' : 'upcoming'
          return (
            <li key={step} aria-current={status === 'current' ? 'step' : undefined} className="flex items-center gap-sm">
              <StepDot number={i + 1} status={status} />
              <span className={status === 'current' ? 'type-strong' : 'type-body'}>{step}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
