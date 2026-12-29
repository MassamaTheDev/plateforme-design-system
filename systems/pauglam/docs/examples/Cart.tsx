import { useState } from 'react'
import { Cart, MiniCart } from '@pauglam/ui'
import { photos } from '../data'

/** Page panier */
export function Page() {
  const [quantity, setQuantity] = useState(2)
  const [removed, setRemoved] = useState<string[]>([])
  const items = [
    { id: 'rose', name: 'Savon à la rose et au karité', info: 'Format 100 g, parfum rose', image: photos.rose, price: 13.9 * quantity, quantity },
    { id: 'mure', name: 'Brume corps', info: '100 ml, parfum mûre', image: photos.mure, price: 12.9, quantity: 0, state: 'out-of-stock' as const },
    { id: 'bombe', name: 'Mini bombe de bain', info: 'Offerte dès 25 €', image: photos.bombe, price: 0, quantity: 1, state: 'gift' as const },
  ].filter((item) => !removed.includes(item.id))
  const subtotal = removed.includes('rose') ? 0 : 13.9 * quantity
  return (
    <Cart
      items={items}
      subtotal={subtotal}
      shipping={0}
      total={subtotal}
      continueHref="#cart"
      onQuantityChange={(_, next) => setQuantity(next)}
      onRemove={(id) => setRemoved([...removed, id])}
      onCheckout={() => {}}
    />
  )
}

/** Mini-panier */
export function Mini() {
  const [quantity, setQuantity] = useState(1)
  return (
    <MiniCart
      items={[{ id: 'rose', name: 'Savon à la rose et au karité', info: 'Format 100 g', image: photos.rose, price: 13.9 * quantity, quantity }]}
      subtotal={13.9 * quantity}
      cartHref="#cart"
      onQuantityChange={(_, next) => setQuantity(next)}
      onRemove={() => {}}
      onClose={() => {}}
      onCheckout={() => {}}
    />
  )
}
