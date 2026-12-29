import { Badge } from '@pauglam/ui'

/** Nouveauté et promotion */
export function Promo() {
  return (
    <>
      <Badge />
      <Badge variant="promo-pink" />
      <Badge variant="promo-orange" />
      <Badge variant="promo-red">Offre limitée</Badge>
    </>
  )
}

/** Stock */
export function Stock() {
  return (
    <>
      <Badge variant="in-stock" />
      <Badge variant="limited-stock" />
      <Badge variant="low-stock" />
      <Badge variant="sold-out" />
    </>
  )
}

/** Statut */
export function Status() {
  return (
    <>
      <Badge variant="draft" />
      <Badge variant="pending" />
      <Badge variant="shipped" />
      <Badge variant="delivered" />
      <Badge variant="cancelled" />
    </>
  )
}
