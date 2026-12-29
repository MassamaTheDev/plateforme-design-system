import { useState } from 'react'
import { QuantityInput } from '@pauglam/ui'

/** De 0 à 3 */
export function Default() {
  const [quantity, setQuantity] = useState(1)
  return <QuantityInput value={quantity} onChange={setQuantity} max={3} productName="Fleur de cerise" />
}
