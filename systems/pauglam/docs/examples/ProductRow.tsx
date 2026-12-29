import { ProductTable } from '@pauglam/ui'
import { photos } from '../data'

/** Dans son tableau */
export function Table() {
  return (
    <ProductTable
      products={[
        { name: 'Fleur de cerise', image: photos.cerise, price: 8, status: 'online', stock: 'low-stock', editHref: '#productrow' },
        { name: 'Brume mûre', image: photos.mure, price: 12.9, status: 'draft', stock: 'limited-stock', editHref: '#productrow' },
        { name: 'Savon à la rose', image: photos.rose, price: 6.9, status: 'sold-out', stock: 'sold-out', editHref: '#productrow' },
      ]}
    />
  )
}
