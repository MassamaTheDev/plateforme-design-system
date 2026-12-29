import { TrendingCard } from '@pauglam/ui'
import { photos } from '../data'

/** Bombe de bain */
export function Default() {
  return (
    <TrendingCard
      title="Bombe de bain fleurie"
      description="Parfumez votre bain avec une bombe naturelle, décorée à la main."
      image={photos.bombe}
      onAdd={() => {}}
    />
  )
}
