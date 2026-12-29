import { Button } from '../atoms/Button'
import { Icon } from '../atoms/Icon'
import { MapView } from './MapView'

export type MapTextProps = {
  /** Titre. */
  title: string
  /** Adresse postale. */
  address: string
  /** Un jour ou une plage de jours par ligne. */
  hours: { day: string; time: string }[]
  /** Lien vers l'itinéraire. */
  directionsHref: string
}

/** Carte, adresse et horaires. */
export function MapText({ title, address, hours, directionsHref }: MapTextProps) {
  return (
    <section className="grid items-center gap-lg desktop:grid-cols-2 desktop:gap-2xl">
      <MapView label={`Carte : ${address}`} className="h-60 desktop:h-[420px]">
        <Icon name="map-point" size={48} />
      </MapView>
      <div className="flex flex-col items-start gap-lg desktop:px-xl">
        <h2 className="type-h2">{title}</h2>
        <p className="type-strong flex gap-sm">
          <Icon name="map-point" /> {address}
        </p>
        <dl className="flex w-full flex-col gap-xs">
          {hours.map(({ day, time }) => (
            <div key={day} className="flex justify-between gap-md">
              <dt className="type-body">{day}</dt>
              <dd className="type-strong">{time}</dd>
            </div>
          ))}
        </dl>
        <Button href={directionsHref}>Itinéraire</Button>
      </div>
    </section>
  )
}
