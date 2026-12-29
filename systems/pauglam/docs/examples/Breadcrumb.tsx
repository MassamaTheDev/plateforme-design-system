import { Breadcrumb } from '@pauglam/ui'

/** Fiche produit */
export function Product() {
  return (
    <Breadcrumb
      items={[
        { label: 'Accueil', href: '#accueil' },
        { label: 'Catalogue', href: '#catalogue' },
        { label: 'Bain', href: '#bain' },
        { label: 'Fleur de cerise', href: '#cerise' },
      ]}
    />
  )
}
