import { OrderSummary, PromoCode } from '@pauglam/ui'

const lines = [
  { label: 'Sous-total (2 articles)', amount: 38 },
  { label: 'Livraison', amount: 'Offerte' },
]

/** Avec code promo */
export function Default() {
  return <OrderSummary lines={lines} total={38} promo={<PromoCode buttonVariant="secondary" onApply={() => {}} />} onCheckout={() => {}} />
}

/** Code appliqué, replié au départ */
export function Collapsed() {
  return <OrderSummary collapsed lines={[...lines, { label: 'Code BIENVENUE10', amount: -3.8 }]} total={34.2} onCheckout={() => {}} />
}
