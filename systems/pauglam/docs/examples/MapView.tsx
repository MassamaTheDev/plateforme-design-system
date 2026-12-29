import { Icon, mapThemes, MapView } from '@pauglam/ui'

/** Six thèmes */
export function Themes() {
  return (
    <div className="grid w-full gap-md desktop:grid-cols-3">
      {mapThemes.map((theme) => (
        <figure key={theme}>
          <MapView theme={theme} label={`Carte, thème ${theme}`} className="h-40">
            <Icon name="map-point" size={40} className={['night', 'dark', 'aubergine'].includes(theme) ? 'text-white' : ''} />
          </MapView>
          <figcaption className="type-small mt-xs">{theme}</figcaption>
        </figure>
      ))}
    </div>
  )
}
