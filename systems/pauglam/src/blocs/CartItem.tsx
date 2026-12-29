import { cx } from '../cx'
import { Badge } from '../atoms/Badge'
import { Icon } from '../atoms/Icon'
import { NavItem } from '../atoms/NavItem'
import { Price } from '../atoms/Price'
import { QuantityInput } from '../atoms/QuantityInput'

export type CartItemProps = {
  /** Nom affiché. */
  name: string
  /** Format, parfum... */
  info: string
  /** Adresse de l'image. */
  image: string
  /** Prix de la ligne en euros. */
  price: number
  /** Quantité dans le panier. */
  quantity: number
  /** Quantité maximale autorisée. */
  maxQuantity?: number
  /** default : modifiable. out-of-stock : rupture. gift : cadeau offert, quantité fixe. */
  state?: 'default' | 'out-of-stock' | 'gift'
  /** Reçoit la nouvelle quantité. */
  onQuantityChange?: (quantity: number) => void
  /** Suppression de l'élément. */
  onRemove?: () => void
  /** Demande d'alerte de retour en stock. */
  onNotify?: () => void
  /** Garde la disposition mobile sur desktop (mini-panier). */
  compact?: boolean
}

/** Ligne du panier. */
export function CartItem({
  name, info, image, price, quantity, maxQuantity, state = 'default', onQuantityChange, onRemove, onNotify, compact,
}: CartItemProps) {
  const out = state === 'out-of-stock'
  const gift = state === 'gift'
  return (
    <article
      className={cx(
        "grid grid-cols-[72px_1fr_auto] items-center gap-x-md gap-y-xs border-b border-default py-md [grid-template-areas:'image_infos_remove'_'image_quantity_price']",
        !compact && "desktop:grid-cols-[96px_1fr_auto_96px_40px] desktop:gap-x-lg desktop:[grid-template-areas:'image_infos_quantity_price_remove']",
      )}
    >
      <img src={image} alt="" className={cx('aspect-square w-full self-start rounded-xs object-cover [grid-area:image]', out && 'opacity-50')} />
      <div className="flex flex-col items-start gap-xs self-start [grid-area:infos] desktop:self-center">
        <h3 className="type-strong">{name}</h3>
        <p className="type-small">{info}</p>
        {out && <Badge variant="sold-out">Rupture de stock</Badge>}
        {gift && <Badge variant="promo-pink">Cadeau offert</Badge>}
      </div>
      <div className="[grid-area:quantity]">
        {out && <NavItem onClick={onNotify}>Me prévenir</NavItem>}
        {gift && <span className="type-small">Quantité {quantity}</span>}
        {state === 'default' && (
          <QuantityInput value={quantity} min={1} max={maxQuantity} productName={name} onChange={(next) => onQuantityChange?.(next)} />
        )}
      </div>
      <div className="justify-self-end [grid-area:price]">
        {gift ? <span className="type-strong">Offert</span> : <Price type={out ? 'struck' : 'price'} amount={price} />}
      </div>
      {!gift && onRemove && (
        <button
          type="button"
          aria-label={`Retirer du panier : ${name}`}
          onClick={onRemove}
          className="inline-flex size-10 items-center justify-center self-start justify-self-end rounded-full transition-colors [grid-area:remove] hover:bg-pink-light desktop:self-center"
        >
          <Icon name="trash" size={20} />
        </button>
      )}
    </article>
  )
}
