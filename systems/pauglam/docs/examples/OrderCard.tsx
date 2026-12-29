import { OrderCard } from '@pauglam/ui'
import { photos } from '../data'

const order = { number: 'PG-2048', date: '12 novembre 2026', images: [photos.rose, photos.cerise, photos.mure], itemCount: 3, total: 38, onAction: () => {} }

/** Quatre statuts */
export function Statuses() {
  return (
    <>
      <OrderCard {...order} status="preparing" />
      <OrderCard {...order} status="shipped" />
      <OrderCard {...order} status="delivered" />
      <OrderCard {...order} status="cancelled" />
    </>
  )
}
