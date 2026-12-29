import { useState } from 'react'
import { LoadMoreButton, Pagination } from '@pauglam/ui'

/** Douze pages */
export function Default() {
  const [page, setPage] = useState(3)
  return <Pagination page={page} pageCount={12} onChange={setPage} />
}

/** Charger plus */
export function LoadMore() {
  return <LoadMoreButton />
}
