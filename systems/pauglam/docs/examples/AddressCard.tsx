import { AddAddressCard, AddressCard } from '@pauglam/ui'

const address = { name: 'Camille Martin', street: '12 rue des Lilas', city: '75011 Paris', country: 'France', phone: '06 12 34 56 78', onEdit: () => {}, onDelete: () => {} }

/** Par défaut, secondaire, ajout */
export function Types() {
  return (
    <>
      <AddressCard {...address} isDefault />
      <AddressCard {...address} />
      <AddAddressCard onClick={() => {}} />
    </>
  )
}
