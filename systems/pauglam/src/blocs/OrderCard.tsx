import { Badge, type BadgeVariant } from '../atoms/Badge'
import { Button, type ButtonVariant } from '../atoms/Button'
import { Price } from '../atoms/Price'

const statuses = {
  preparing: { badge: 'pending', label: 'En préparation', action: 'Voir le détail', variant: 'secondary-alt' },
  shipped: { badge: 'shipped', label: undefined, action: 'Suivre le colis', variant: 'primary' },
  delivered: { badge: 'delivered', label: undefined, action: 'Racheter', variant: 'secondary' },
  cancelled: { badge: 'cancelled', label: undefined, action: 'Racheter', variant: 'secondary-alt' },
} satisfies Record<string, { badge: BadgeVariant; label?: string; action: string; variant: ButtonVariant }>

export type OrderCardProps = {
  /** Numéro de commande, par exemple « PG-2048 ». */
  number: string
  /** Date de la commande. */
  date: string
  /** Le statut choisit le badge et l'action proposée. */
  status: keyof typeof statuses
  /** Photos des articles, trois au plus. */
  images: string[]
  /** Nombre d'articles. */
  itemCount: number
  /** Montant total en euros. */
  total: number
  /** Clic sur le bouton de la carte. */
  onAction: () => void
}

/** Résumé d'une commande dans l'espace client. */
export function OrderCard({ number, date, status, images, itemCount, total, onAction }: OrderCardProps) {
  const { badge, label, action, variant } = statuses[status]
  return (
    <article className="flex w-full max-w-[520px] flex-col gap-md rounded-xl border border-neutral-200 bg-surface p-lg">
      <div className="flex items-center justify-between gap-sm">
        <div className="flex flex-col gap-2xs">
          <h3 className="type-strong">Commande {number}</h3>
          <p className="type-small">Passée le {date}</p>
        </div>
        <Badge variant={badge}>{label}</Badge>
      </div>
      <div className="flex items-center gap-sm border-y border-neutral-200 py-md">
        {images.slice(0, 3).map((src, i) => (
          <img key={i} src={src} alt="" loading="lazy" className="size-16 rounded-lg object-cover" />
        ))}
        <span className="type-small ml-auto">{itemCount > 1 ? `${itemCount} articles` : `${itemCount} article`}</span>
      </div>
      <div className="flex items-center justify-between gap-sm">
        <Price type="total" amount={total} />
        <Button size="xs" variant={variant} onClick={onAction} aria-label={`${action} : commande ${number}`}>
          {action}
        </Button>
      </div>
    </article>
  )
}
