import { ProfileCard } from '@pauglam/ui'
import { photos } from '../data'

const person = { name: 'Amélie', role: 'Savonnière et fondatrice', quote: 'Je crée chaque savon comme un petit cadeau.', image: photos.mains }

/** Portrait et compact */
export function Layouts() {
  return (
    <>
      <ProfileCard {...person} />
      <ProfileCard {...person} layout="compact" />
    </>
  )
}
