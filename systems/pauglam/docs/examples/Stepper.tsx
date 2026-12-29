import { StepDot, Stepper } from '@pauglam/ui'

/** Parcours de commande */
export function Checkout() {
  return <Stepper steps={['Panier', 'Livraison', 'Paiement']} current={2} />
}

/** Pastilles seules */
export function Dots() {
  return (
    <>
      <StepDot number={1} status="done" />
      <StepDot number={2} status="current" />
      <StepDot number={3} />
    </>
  )
}
