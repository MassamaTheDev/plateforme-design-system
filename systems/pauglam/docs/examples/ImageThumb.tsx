import { ImageThumb } from '@pauglam/ui'
import { photos } from '../data'

/** États */
export function States() {
  return (
    <>
      <ImageThumb name="savon-rose.jpg" src={photos.rose} onRemove={() => {}} />
      <ImageThumb name="savon-rose-face.jpg" src={photos.rose} main onRemove={() => {}} />
      <ImageThumb name="savon-rose-dos.jpg" progress={60} />
      <ImageThumb name="savon-rose-lourd.jpg" error onRetry={() => {}} />
    </>
  )
}
