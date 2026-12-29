import { useState } from 'react'
import { Badge, type BadgeVariant } from '../atoms/Badge'
import { Price } from '../atoms/Price'
import { QuantityInput } from '../atoms/QuantityInput'
import { Rating } from '../atoms/Rating'
import { CtaActions } from '../blocs/CtaActions'
import { Dropdown } from '../blocs/Dropdown'

export type ProductInfoProps = {
  /** Nom affiché. */
  name: string
  /** Texte court sous le titre. */
  description: string
  /** Prix en euros. */
  price: number
  /** Ancien prix en euros, affiché barré. */
  oldPrice?: number
  /** Badge au-dessus du nom (variante et texte). */
  badge?: { variant: BadgeVariant; label?: string }
  /** Note de 0 à 5. */
  rating: number
  /** Nombre d'avis. */
  reviewCount: number
  /** Caractéristiques, dans l'ordre d'affichage. */
  details: { label: string; value: string }[]
  /** Formats en vente. Sans eux, la liste disparaît. */
  formats?: string[]
  /** Quantité maximale autorisée. */
  maxQuantity?: number
  /** Conditions de livraison et de retour. */
  deliveryNote: string
  /** Le produit est-il dans les favoris ? */
  favorite: boolean
  /** Ajout ou retrait des favoris. */
  onFavorite: () => void
  /** Reçoit la quantité et le format choisis. */
  onAdd: (selection: { quantity: number; format: string }) => void
}

/** Colonne d'informations de la fiche produit. */
export function ProductInfo({
  name, description, price, oldPrice, badge, rating, reviewCount, details, formats = [], maxQuantity, deliveryNote, favorite, onFavorite, onAdd,
}: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1)
  const [format, setFormat] = useState('')
  const [formatError, setFormatError] = useState<string>()

  const add = () => {
    if (formats.length > 0 && !format) return setFormatError('Choisissez un format')
    onAdd({ quantity, format })
  }

  return (
    <section className="flex w-full max-w-[536px] flex-col items-start gap-lg">
      {badge && <Badge variant={badge.variant}>{badge.label}</Badge>}
      <h1 className="type-h1">{name}</h1>
      <p className="flex flex-wrap items-center gap-sm">
        <Rating value={rating} count={reviewCount} />
        <span aria-hidden className="type-small">
          {rating.toLocaleString('fr-FR')} sur 5
        </span>
      </p>
      <Price amount={price} oldAmount={oldPrice} type={oldPrice ? 'promo' : 'price'} size="lg" />
      <p className="type-body">{description}</p>
      <dl className="flex w-full flex-col gap-sm rounded-lg border border-default bg-surface p-md">
        {details.map((detail) => (
          <div key={detail.label} className="flex justify-between gap-md">
            <dt className="type-small">{detail.label}</dt>
            <dd className="type-strong text-right">{detail.value}</dd>
          </div>
        ))}
      </dl>
      {formats.length > 0 && (
        <Dropdown
          label="Format"
          options={formats}
          value={format}
          error={formatError}
          onChange={(next) => {
            setFormat(next)
            setFormatError(undefined)
          }}
        />
      )}
      <div className="flex items-center gap-lg">
        <span className="type-strong">Quantité</span>
        <QuantityInput value={quantity} min={1} max={maxQuantity} productName={name} onChange={setQuantity} />
      </div>
      <CtaActions
        actions={[
          { label: 'Ajouter au panier', onClick: add },
          { label: favorite ? 'Retirer des favoris' : 'Ajouter aux favoris', onClick: onFavorite },
        ]}
      />
      <p className="type-small">{deliveryNote}</p>
    </section>
  )
}
