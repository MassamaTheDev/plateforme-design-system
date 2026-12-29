import { useState } from 'react'
import { CartItem } from '@pauglam/ui'
import { photos } from '../data'

const item = { name: 'Savon à la rose et au karité', info: 'Format 100 g, parfum rose', image: photos.rose }

/** Modifiable, en rupture, offert */
export function States() {
  const [quantity, setQuantity] = useState(1)
  return (
    <div className="w-full max-w-[720px]">
      <CartItem {...item} price={13.9 * quantity} quantity={quantity} onQuantityChange={setQuantity} onRemove={() => {}} />
      <CartItem {...item} price={13.9} quantity={1} state="out-of-stock" onNotify={() => {}} onRemove={() => {}} />
      <CartItem {...item} price={0} quantity={1} state="gift" />
    </div>
  )
}

/** Version compacte (mini-panier) */
export function Compact() {
  return (
    <div className="w-full max-w-[350px]">
      <CartItem {...item} compact price={13.9} quantity={1} onRemove={() => {}} />
    </div>
  )
}
