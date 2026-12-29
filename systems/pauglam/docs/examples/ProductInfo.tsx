import { useState } from 'react'
import { ProductInfo } from '@pauglam/ui'

/** Fiche produit */
export function Default() {
  const [favorite, setFavorite] = useState(false)
  return (
    <ProductInfo
      name="Fleur de cerise"
      price={8}
      badge={{ variant: 'new' }}
      rating={4.8}
      reviewCount={42}
      description="Bain moussant au parfum de fleur de cerise, coulé à la main à Caudry. Un bouchon sous l'eau chaude suffit : la mousse monte et le bain rosit."
      details={[
        { label: 'Type', value: 'Bain moussant' },
        { label: 'Conservation', value: '12 mois après ouverture' },
        { label: 'Contenance', value: '250 ml' },
        { label: 'Dosage', value: '1 bouchon par bain' },
      ]}
      formats={['250 ml', '500 ml']}
      maxQuantity={5}
      deliveryNote="Livraison dès 5,90 €, offerte dès 50 €. Retrait gratuit à Caudry, retours sous 14 jours."
      favorite={favorite}
      onFavorite={() => setFavorite(!favorite)}
      onAdd={() => {}}
    />
  )
}
