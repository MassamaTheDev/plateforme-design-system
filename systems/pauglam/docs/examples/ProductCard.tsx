import { useState } from 'react'
import { ProductCard } from '@pauglam/ui'
import { photos } from '../data'

/** En vente, en promotion, épuisé (survolez ou tabulez) */
export function States() {
  const [favorite, setFavorite] = useState(false)
  return (
    <>
      <ProductCard
        name="Fleur de cerise" description="Bain moussant, 250 ml" price={8} image={photos.cerise} href="#productcard"
        rating={4.5} reviewCount={128} badge={{ variant: 'new' }}
        favorite={favorite} onFavorite={() => setFavorite(!favorite)} onAdd={() => {}}
      />
      <ProductCard
        name="Brume corps" description="Mûre, 100 ml" price={5.6} oldPrice={8} image={photos.mure} href="#productcard"
        rating={4} reviewCount={36} badge={{ variant: 'promo-pink', label: '-30 %' }} onAdd={() => {}}
      />
      <ProductCard
        name="Savon à la rose" description="Savon, 100 g" price={6.9} image={photos.rose} href="#productcard"
        rating={5} reviewCount={74} soldOut onFavorite={() => {}} onNotify={() => {}}
      />
    </>
  )
}
