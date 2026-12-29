import { Features } from '@pauglam/ui'

/** Trois arguments */
export function Default() {
  return (
    <Features
      features={[
        { icon: 'heart', title: 'Fait main', text: 'Coulé et découpé à la main dans notre atelier.' },
        { icon: 'package-box', title: 'Livraison soignée', text: 'Colis éco-conçu, expédié sous 48 h.' },
        { icon: 'lock', title: 'Paiement sécurisé', text: 'Transactions protégées, retours sous 14 jours.' },
      ]}
    />
  )
}
