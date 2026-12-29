import { BundleCard } from '@pauglam/ui'
import { photos } from '../data'

/** Coffret prêt et coffret à composer */
export function Types() {
  return (
    <>
      <BundleCard
        title="Coffret Douceur" description="3 savons, 1 brume et 1 bougie" badge="Économisez 15 %"
        images={[photos.rose, photos.bombe, photos.avoine]} price={42.5} oldPrice={50} onAction={() => {}}
      />
      <BundleCard
        type="custom" title="Coffret sur mesure" description="Choisissez de 3 à 6 produits" badge="Personnalisable"
        images={[photos.mure, photos.cerise, photos.coffret]} price={35} onAction={() => {}}
      />
    </>
  )
}
