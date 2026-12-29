import { Step, type StepProps } from '../blocs/Step'

export type StepsProps = {
  /** Étapes, dans l'ordre (titre et texte). */
  steps: Omit<StepProps, 'number' | 'connector'>[]
}

/** Mode d'emploi en étapes numérotées : en ligne sur desktop, empilé sur mobile. */
export function Steps({ steps }: StepsProps) {
  return (
    <ol className="grid gap-md desktop:auto-cols-fr desktop:grid-flow-col desktop:gap-xl">
      {steps.map((step, i) => (
        <li key={i}>
          <Step {...step} number={i + 1} />
        </li>
      ))}
    </ol>
  )
}
