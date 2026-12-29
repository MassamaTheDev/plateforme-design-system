import { Popup } from '@pauglam/ui'

/** Stock limité */
export function LimitedStock() {
  return (
    <Popup
      title="Plus que 2 en stock !"
      text="Ce savon part vite. Ajoutez-le avant qu'il ne disparaisse."
      actions={[{ label: 'Ajouter au panier' }, { label: 'Plus tard' }]}
      onClose={() => {}}
    />
  )
}
