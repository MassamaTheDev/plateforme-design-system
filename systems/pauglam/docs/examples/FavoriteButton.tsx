import { useState } from 'react'
import { FavoriteButton } from '@pauglam/ui'

/** Sur une photo et en ligne */
export function Placements() {
  const [liked, setLiked] = useState(true)
  return (
    <>
      <FavoriteButton active={liked} productName="Fleur de cerise" onClick={() => setLiked(!liked)} />
      <FavoriteButton active={!liked} placement="inline" productName="Brume mûre" onClick={() => setLiked(!liked)} />
    </>
  )
}
