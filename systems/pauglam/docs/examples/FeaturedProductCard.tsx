import { FeaturedProductCard } from '@pauglam/ui'
import { photos } from '../data'

const product = {
  title: 'Fleur de cerise',
  description: 'Un bain moussant gourmand, parfumé à la cerise et fabriqué à la main en petite série.',
  image: photos.cerise,
  price: 8,
  href: '#featuredproductcard',
  badge: 'Coup de cœur',
  rating: 4.5,
  reviewCount: 128,
}

/** Horizontal */
export function Horizontal() {
  return <FeaturedProductCard {...product} onAdd={() => {}} />
}

/** Vertical */
export function Vertical() {
  return <FeaturedProductCard {...product} layout="vertical" onAdd={() => {}} />
}
