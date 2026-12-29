import { DealCard } from '@pauglam/ui'
import { photos } from '../data'

/** Bon plan et vente flash */
export function Types() {
  return (
    <>
      <DealCard title="Brume corps, mûre" image={photos.mure} href="#dealcard" price={5.6} oldPrice={8} discount="-30 %" />
      <DealCard title="Lait d'avoine" image={photos.avoine} href="#dealcard" price={4.8} oldPrice={8} discount="-40 %" countdown={['02 j', '14 h', '36 min']} />
    </>
  )
}
