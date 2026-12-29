import { Steps } from '@pauglam/ui'

/** Commander en quatre étapes */
export function Order() {
  return (
    <Steps
      steps={[
        { title: 'Choisissez votre savon', text: 'Parcourez la collection et ajoutez vos favoris au panier.' },
        { title: 'Validez votre commande', text: 'Paiement sécurisé, livraison offerte dès 50 €.' },
        { title: 'Nous la préparons', text: 'Emballée à la main dans notre atelier.' },
        { title: 'Recevez votre colis', text: 'Expédié sous 48 h.' },
      ]}
    />
  )
}
