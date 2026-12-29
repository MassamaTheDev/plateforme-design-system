import { MapText } from '@pauglam/ui'

/** Boutique */
export function Default() {
  return (
    <MapText
      title="Venez nous rendre visite"
      address="1 rue de la Boutique, 59540 Caudry"
      directionsHref="#maptext"
      hours={[
        { day: 'Mardi à vendredi', time: '10 h - 18 h 30' },
        { day: 'Samedi', time: '10 h - 18 h' },
        { day: 'Dimanche et lundi', time: 'Fermé' },
      ]}
    />
  )
}
