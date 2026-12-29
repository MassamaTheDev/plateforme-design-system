import { Carousel, CategoryCard, ReviewCard, TrendingCard } from '@pauglam/ui'
import { photos } from '../data'

/** Avis */
export function Reviews() {
  const texts = ['La texture est douce et le parfum tient longtemps.', 'Mousse généreuse, peau toute douce.', 'Joli coffret, livré très vite.', 'Mon savon préféré pour les mains.', 'Une odeur de fleur de cerise parfaite.']
  return (
    <Carousel label="Avis clients">
      {texts.map((text) => (
        <ReviewCard key={text} rating={5} text={text} author="Camille" date="12 novembre 2026" verified />
      ))}
    </Carousel>
  )
}

/** Catégories */
export function Categories() {
  return (
    <Carousel label="Catégories">
      <CategoryCard title="Savons" count={12} image={photos.savons} href="#carousel" />
      <CategoryCard title="Bain" count={18} image={photos.bain} href="#carousel" />
      <CategoryCard title="Soins" count={8} image={photos.soins} href="#carousel" />
      <CategoryCard title="Maison" count={9} image={photos.maison} href="#carousel" />
    </Carousel>
  )
}

/** Tendances */
export function Trending() {
  return (
    <Carousel label="Tendances" cardWidth={360}>
      {[photos.bombe, photos.rose, photos.cerise, photos.mure].map((image, i) => (
        <TrendingCard key={i} title="Bombe de bain" description="Décorée à la main." image={image} onAdd={() => {}} />
      ))}
    </Carousel>
  )
}
