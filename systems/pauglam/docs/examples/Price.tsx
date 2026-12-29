import { Price } from '@pauglam/ui'

/** Types */
export function Types() {
  return (
    <>
      <Price amount={24.9} />
      <Price amount={24.9} type="struck" />
      <Price amount={24.9} oldAmount={32} type="promo" />
      <Price amount={35} type="from" />
      <Price amount={38} type="total" />
    </>
  )
}

/** Grande taille */
export function Large() {
  return (
    <>
      <Price amount={24.9} size="lg" />
      <Price amount={24.9} oldAmount={32} type="promo" size="lg" />
      <Price amount={38} type="total" size="lg" />
    </>
  )
}
