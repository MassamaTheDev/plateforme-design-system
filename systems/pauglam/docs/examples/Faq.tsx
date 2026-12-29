import { Faq } from '@pauglam/ui'

/** Première question ouverte */
export function Default() {
  return (
    <Faq
      subtitle="Tout savoir sur nos savons faits main, la livraison et le paiement."
      defaultOpen={0}
      contactHref="#faq"
      items={[
        { question: 'Comment conserver mon savon ?', answer: "Rangez-le sur un support drainant, à l'abri de l'eau stagnante." },
        { question: 'Quels sont les délais de livraison ?', answer: 'Les commandes partent sous 48 h.' },
        { question: 'Puis-je retourner une commande ?', answer: 'Oui, sous 14 jours.' },
      ]}
    />
  )
}
