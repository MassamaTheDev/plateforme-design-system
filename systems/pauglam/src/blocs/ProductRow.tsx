import { cx } from '../cx'
import { Badge, type BadgeVariant } from '../atoms/Badge'
import { Price } from '../atoms/Price'
import { TextLink } from '../atoms/TextLink'

const statuses = {
  online: { label: 'En ligne', look: 'border-2 border-teal-mint' },
  draft: { label: 'Brouillon', look: 'border-2 border-neutral-300' },
  'sold-out': { label: 'Épuisé', look: 'bg-pink-200' },
}

export type ProductRowProps = {
  /** Nom du produit. */
  name: string
  /** Adresse de l'image. */
  image: string
  /** Prix en euros. */
  price: number
  /** État de publication. */
  status: keyof typeof statuses
  /** Niveau de stock, affiché en badge. */
  stock: Extract<BadgeVariant, 'in-stock' | 'limited-stock' | 'low-stock' | 'sold-out'>
  /** Page de modification du produit. */
  editHref: string
}

/** Ligne du tableau des produits (back-office). À placer dans le <tbody> de ProductTable. */
export function ProductRow({ name, image, price, status, stock, editHref }: ProductRowProps) {
  return (
    <tr className="border-b border-default">
      <th scope="row" className="type-strong px-card py-md text-left">
        <span className="flex items-center gap-md">
          <img src={image} alt="" className="size-12 rounded-sm object-cover" />
          {name}
        </span>
      </th>
      <td className="pr-lg">
        <span className={cx('type-small inline-flex min-h-10 items-center rounded-lg px-md whitespace-nowrap', statuses[status].look)}>{statuses[status].label}</span>
      </td>
      <td className="pr-lg">
        <Badge variant={stock} />
      </td>
      <td className="pr-lg">
        <Price amount={price} />
      </td>
      <td className="pr-card">
        <TextLink href={editHref} aria-label={`Modifier ${name}`}>
          Modifier
        </TextLink>
      </td>
    </tr>
  )
}

export type ProductTableProps = {
  /** Produits, une ligne chacun (voir ProductRow). */
  products: ProductRowProps[]
}

/** Tableau des produits, avec ses en-têtes de colonne. Il défile horizontalement si la place manque. */
export function ProductTable({ products }: ProductTableProps) {
  return (
    <div className="w-full overflow-x-auto" tabIndex={0} role="region" aria-label="Produits">
      <table className="w-full min-w-[760px] border-collapse">
        <thead>
          <tr className="type-small border-b border-default text-left">
            {['Produit', 'Statut', 'Stock', 'Prix', 'Action'].map((title, i) => (
              <th key={title} scope="col" className={cx('py-sm pr-lg', i === 0 && 'pl-card')}>
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <ProductRow key={product.name} {...product} />
          ))}
        </tbody>
      </table>
    </div>
  )
}
