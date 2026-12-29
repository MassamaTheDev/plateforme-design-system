import { Image } from '@pauglam/ui'
import { photos } from '../data'

/** Proportions */
export function Ratios() {
  return (
    <>
      <Image src={photos.rose} alt="Savon en forme de rose" caption="Savon à la rose, fait main" className="max-w-[200px]" />
      <Image src={photos.blog} alt="Bain moussant rose" ratio="4:3" className="max-w-[200px]" />
      <Image src={photos.hero} alt="Savons et bombes de bain" ratio="16:9" className="max-w-[200px]" />
    </>
  )
}

/** Image en attente */
export function Loading() {
  return <Image alt="" ratio="4:3" className="max-w-[200px]" />
}
