import { Rating } from '@pauglam/ui'

/** Notes */
export function Values() {
  return (
    <>
      <Rating value={0} count={0} />
      <Rating value={3.5} count={12} />
      <Rating value={4.8} count={128} />
      <Rating value={5} />
    </>
  )
}
