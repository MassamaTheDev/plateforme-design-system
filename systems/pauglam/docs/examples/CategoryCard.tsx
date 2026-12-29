import { CategoryCard } from '@pauglam/ui'
import { photos } from '../data'

/** Grande et petite */
export function Sizes() {
  return (
    <>
      <CategoryCard title="Savons de douche" count={12} image={photos.savons} href="#categorycard" />
      <CategoryCard size="small" title="Soins" count={8} image={photos.soins} href="#categorycard" />
    </>
  )
}
