import { Tabs } from '@pauglam/ui'

/** Fiche produit */
export function Product() {
  return (
    <Tabs
      label="Informations du produit"
      className="w-full"
      items={[
        { id: 'description', label: 'Description', content: 'Bain moussant au parfum de fleur de cerise.' },
        { id: 'ingredients', label: 'Ingrédients', content: 'Huiles végétales, eau, parfum naturel.' },
        { id: 'livraison', label: 'Livraison', content: 'Expédition sous 48 h.' },
        { id: 'avis', label: 'Avis', count: 12, content: '4,8 sur 5 en moyenne.' },
      ]}
    />
  )
}
