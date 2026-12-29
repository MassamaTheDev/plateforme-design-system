import { ImageText } from '@pauglam/ui'
import { photos } from '../data'

const content = {
  title: 'Notre atelier',
  text: 'Chaque savon est coulé à la main en petite série, puis laissé à reposer plusieurs semaines pour une mousse douce et une peau apaisée.',
  image: photos.mains,
  imageAlt: 'Deux mains tiennent un savon rose',
  action: { label: "Découvrir l'atelier", href: '#imagetext' },
}

/** Image à gauche */
export function Left() {
  return <ImageText {...content} />
}

/** Image à droite */
export function Right() {
  return <ImageText {...content} imagePosition="right" />
}
