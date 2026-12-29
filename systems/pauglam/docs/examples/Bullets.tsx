import { Bullets } from '@pauglam/ui'

const items = ['Savonnerie artisanale en petite série', 'Huiles végétales biologiques', 'Sans parfum de synthèse', 'Emballage recyclable', 'Livraison soignée en 48 h', 'Satisfait ou remboursé']

/** Une colonne */
export function One() {
  return <Bullets items={items.slice(0, 4)} />
}

/** Deux colonnes, avec coches */
export function Two() {
  return <Bullets items={items} marker="check" columns={2} />
}
