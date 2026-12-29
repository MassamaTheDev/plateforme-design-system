import { OfferCard } from '@pauglam/ui'
import { photos } from '../data'

/** Trois formats */
export function Sizes() {
  return (
    <>
      <OfferCard
        title="Offre spéciale : 2 achetés = 1 offert" badge="Offre limitée" image={photos.bombe}
        description="Pour tout achat de deux savons, le troisième est offert jusqu'au 31 décembre."
        action={{ label: 'Acheter maintenant', href: '#offercard' }}
      />
      <OfferCard
        size="gift-set" title="Composez votre coffret" badge="Coffrets" image={photos.coffret}
        description="Choisissez vos savons, nous préparons l'emballage."
        action={{ label: 'Composer un coffret', href: '#offercard' }}
      />
      <OfferCard
        size="small" title="Zéro déchet" badge="Engagement"
        description="Tous nos emballages sont recyclables et sans plastique."
        action={{ label: 'En savoir plus', href: '#offercard' }}
      />
    </>
  )
}
