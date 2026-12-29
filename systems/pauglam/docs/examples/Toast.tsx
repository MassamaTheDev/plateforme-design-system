import { Toast } from '@pauglam/ui'

/** Types */
export function Types() {
  return (
    <>
      <Toast action={{ label: 'Voir le panier', onClick: () => {} }}>Produit ajouté au panier</Toast>
      <Toast type="error">Le paiement a échoué</Toast>
      <Toast type="info">Votre session expire dans 5 minutes</Toast>
    </>
  )
}
