import type { ReactNode } from 'react'
import { Button } from '../atoms/Button'
import { Icon } from '../atoms/Icon'
import { formatPrice, Price } from '../atoms/Price'

export type OrderSummaryProps = {
  /** Un nombre s'affiche en euros, un texte tel quel (« Offerte »). */
  lines: { label: string; amount: number | string }[]
  /** Montant total en euros. */
  total: number
  /** Saisie du code promo (voir PromoCode). */
  promo?: ReactNode
  /** Passage à la commande. */
  onCheckout: () => void
  /** Titre. */
  title?: string
  /** Replié au départ : seul le total est visible. */
  collapsed?: boolean
}

/** Récapitulatif de commande. */
export function OrderSummary({ lines, total, promo, onCheckout, title = 'Récapitulatif', collapsed }: OrderSummaryProps) {
  const body = (
    <div className="flex flex-col gap-md">
      <dl className="flex flex-col gap-sm">
        {lines.map((line) => (
          <div key={line.label} className="flex items-center justify-between gap-sm">
            <dt className="type-body">{line.label}</dt>
            <dd className="type-strong whitespace-nowrap">{typeof line.amount === 'number' ? formatPrice(line.amount) : line.amount}</dd>
          </div>
        ))}
      </dl>
      <hr className="border-neutral-200" />
      {promo}
      <Price type="total" size="lg" amount={total} className="w-full justify-between" />
      <Button fullWidth onClick={onCheckout}>
        Passer la commande
      </Button>
      <p className="type-small flex items-center justify-center gap-xs">
        <Icon name="lock" /> Paiement 100 % sécurisé
      </p>
    </div>
  )
  const frame = 'w-full max-w-[400px] rounded-xl border border-neutral-200 bg-surface'

  if (collapsed) {
    return (
      <details className={`${frame} group px-lg py-md desktop:px-xl`}>
        <summary className="flex list-none items-center justify-between gap-sm rounded-xs [&::-webkit-details-marker]:hidden">
          <span className="type-strong">{title}</span>
          <span className="flex items-center gap-sm">
            <Price type="total" amount={total} className="group-open:hidden" />
            <Icon name="chevron-down" className="transition-transform group-open:rotate-180" />
          </span>
        </summary>
        <div className="pt-md">{body}</div>
      </details>
    )
  }
  return (
    <section className={`${frame} flex flex-col gap-md p-lg desktop:p-xl`}>
      <h2 className="type-h3">{title}</h2>
      {body}
    </section>
  )
}
