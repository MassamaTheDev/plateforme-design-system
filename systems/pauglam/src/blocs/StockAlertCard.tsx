import { Badge } from '../atoms/Badge'
import { Button } from '../atoms/Button'

export type StockAlertCardProps = {
  /** Nom du produit. */
  product: string
  /** Adresse de l'image. */
  image: string
  /** Le produit est revenu en stock. */
  available?: boolean
  /** Date de création de l'alerte, par exemple « 3 novembre ». */
  since: string
  /** Clic sur « Désactiver l'alerte ». */
  onDisable: () => void
  /** Clic sur « Voir le produit ». */
  onView: () => void
}

/** Alerte de retour en stock. */
export function StockAlertCard({ product, image, available, since, onDisable, onView }: StockAlertCardProps) {
  return (
    <article className="flex w-full max-w-[600px] flex-col items-start gap-md rounded-xl border border-neutral-200 bg-surface p-md desktop:flex-row desktop:items-center">
      <img src={image} alt="" loading="lazy" className="size-[88px] rounded-lg object-cover" />
      <div className="flex flex-1 flex-col gap-xs">
        <h3 className="type-strong">{product}</h3>
        <p className="type-small">{available ? 'De nouveau disponible' : `Alerte active depuis le ${since}`}</p>
        <Badge variant={available ? 'in-stock' : 'sold-out'} />
      </div>
      {available ? (
        <Button size="xs" onClick={onView}>
          Voir le produit
        </Button>
      ) : (
        <Button size="xs" variant="secondary-alt" onClick={onDisable}>
          Désactiver l'alerte
        </Button>
      )}
    </article>
  )
}
