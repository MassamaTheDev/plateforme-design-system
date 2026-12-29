import { Feature } from '@pauglam/ui'

/** Colonne et ligne */
export function Layouts() {
  return (
    <div className="grid w-full gap-xl desktop:grid-cols-2">
      <Feature icon="heart" title="Fait main" text="Coulé et découpé à la main dans notre atelier." />
      <Feature layout="row" icon="package-box" title="Livraison soignée" text="Colis éco-conçu, expédié sous 48 h." />
    </div>
  )
}
