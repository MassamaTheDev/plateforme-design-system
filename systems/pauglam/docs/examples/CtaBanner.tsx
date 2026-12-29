import { CtaBanner } from '@pauglam/ui'
import { photos } from '../data'

const content = {
  title: 'Des savons faits main, pensés pour votre bien-être',
  actions: [
    { label: 'Découvrir la boutique', href: '#ctabanner' },
    { label: 'Voir les deals', href: '#ctabanner' },
  ],
}

/** Simple */
export function Simple() {
  return <CtaBanner {...content} />
}

/** Avec image */
export function WithImage() {
  return <CtaBanner {...content} variant="image" image={photos.savons} />
}

/** Image en fond */
export function Background() {
  return <CtaBanner {...content} variant="image-bg" image={photos.cadeau} />
}
