import { Button } from '../atoms/Button'
import { Icon } from '../atoms/Icon'
import { NavItem } from '../atoms/NavItem'
import { formatPrice, Price } from '../atoms/Price'
import { CartItem, type CartItemProps } from '../blocs/CartItem'

type CartLine = Omit<CartItemProps, 'compact' | 'onQuantityChange' | 'onRemove' | 'onNotify'> & { id: string }

type CartBase = {
  /** Lignes du panier, avec un id unique chacune. */
  items: CartLine[]
  /** Sous-total en euros. */
  subtotal: number
  /** Reçoit l'id de la ligne et sa nouvelle quantité. */
  onQuantityChange: (id: string, quantity: number) => void
  /** Reçoit l'id de la ligne à retirer. */
  onRemove: (id: string) => void
  /** Reçoit l'id du produit épuisé. */
  onNotify?: (id: string) => void
  /** Passage à la commande. */
  onCheckout: () => void
}

const count = (items: CartLine[]) => items.reduce((sum, item) => sum + item.quantity, 0)

const lines = ({ items, onQuantityChange, onRemove, onNotify }: CartBase, compact = false) =>
  items.map(({ id, ...item }) => (
    <CartItem
      key={id}
      {...item}
      compact={compact}
      onQuantityChange={(quantity) => onQuantityChange(id, quantity)}
      onRemove={() => onRemove(id)}
      onNotify={() => onNotify?.(id)}
    />
  ))

export type CartProps = CartBase & {
  /** Frais de livraison en euros. 0 s'affiche « Offerte ». */
  shipping: number
  /** Total à payer en euros. */
  total: number
  /** Retour au catalogue. */
  continueHref: string
}

/** Page panier. */
export function Cart(props: CartProps) {
  const { items, subtotal, shipping, total, continueHref, onCheckout } = props
  const articles = count(items)
  return (
    <section className="flex w-full max-w-[960px] flex-col gap-lg rounded-xl border border-default bg-surface p-md desktop:p-xl">
      <div className="flex items-center justify-between">
        <h2 className="type-h3">Votre panier</h2>
        <p role="status" className="type-small">
          {articles > 1 ? `${articles} articles` : `${articles} article`}
        </p>
      </div>
      <div>{lines(props)}</div>
      <div className="flex flex-col gap-lg desktop:flex-row desktop:items-end desktop:justify-between">
        <NavItem href={continueHref}>Continuer mes achats</NavItem>
        <div className="flex w-full flex-col gap-sm desktop:max-w-[360px]">
          <p className="type-body flex justify-between">
            Sous-total <span>{formatPrice(subtotal)}</span>
          </p>
          <p className="type-body flex justify-between">
            Livraison <span>{shipping === 0 ? 'Offerte' : formatPrice(shipping)}</span>
          </p>
          <p className="type-strong flex items-center justify-between border-t border-default pt-sm">
            Total <Price amount={total} size="lg" />
          </p>
          <Button size="xl" fullWidth onClick={onCheckout}>
            Passer la commande
          </Button>
        </div>
      </div>
    </section>
  )
}

export type MiniCartProps = CartBase & {
  /** Adresse de la page panier. */
  cartHref: string
  /** Fermeture. */
  onClose: () => void
}

/** Aperçu du panier, ouvert depuis l'en-tête. */
export function MiniCart(props: MiniCartProps) {
  const { items, subtotal, cartHref, onClose, onCheckout } = props
  return (
    <section aria-label="Mon panier" className="flex w-full max-w-[400px] flex-col gap-md rounded-lg border border-default bg-surface p-lg">
      <div className="flex items-center justify-between">
        <h2 className="type-strong">Mon panier ({count(items)})</h2>
        <button type="button" aria-label="Fermer le panier" onClick={onClose} className="-m-[6px] inline-flex size-11 items-center justify-center rounded-full hover:bg-pink-light">
          <Icon name="close-circle-fill" size={20} />
        </button>
      </div>
      <div>{lines(props, true)}</div>
      <p className="type-strong flex justify-between">
        Sous-total <span>{formatPrice(subtotal)}</span>
      </p>
      <Button fullWidth onClick={onCheckout}>
        Commander
      </Button>
      <NavItem href={cartHref} className="self-center">
        Voir le panier
      </NavItem>
    </section>
  )
}
