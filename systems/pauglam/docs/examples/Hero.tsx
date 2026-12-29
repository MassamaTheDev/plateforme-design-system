import { Hero } from '@pauglam/ui'
import { photos } from '../data'

const content = {
  title: 'Des savons faits main, doux pour la peau',
  subtitle: 'Une petite savonnerie artisanale : des recettes naturelles, des couleurs joyeuses et une mousse onctueuse.',
  actions: [
    { label: 'Découvrir la boutique', href: '#hero' },
    { label: 'Notre histoire', href: '#hero' },
  ],
}

/** Texte et image */
export function Split() {
  return <Hero {...content} image={photos.hero} />
}

/** Centré, sans image */
export function Centered() {
  return <Hero {...content} layout="centered" />
}

/** Image en fond */
export function Background() {
  return <Hero {...content} layout="image-left" image={photos.blog} />
}
