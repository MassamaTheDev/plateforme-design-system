import { Step } from '@pauglam/ui'

/** Une étape */
export function Default() {
  return (
    <div className="w-full max-w-[380px]">
      <Step number={1} title="Choisissez votre savon" text="Parcourez la collection et ajoutez vos favoris au panier." />
    </div>
  )
}
