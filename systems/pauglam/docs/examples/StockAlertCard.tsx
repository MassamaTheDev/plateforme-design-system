import { StockAlertCard } from '@pauglam/ui'
import { photos } from '../data'

const alert = { product: 'Savon à la rose', image: photos.rose, since: '3 novembre', onDisable: () => {}, onView: () => {} }

/** Active et disponible */
export function States() {
  return (
    <>
      <StockAlertCard {...alert} />
      <StockAlertCard {...alert} available />
    </>
  )
}
