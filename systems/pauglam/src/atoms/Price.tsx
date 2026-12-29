import { cx } from '../cx'

const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })

/** Met un nombre au format français : 24.9 devient « 24,90 € ». */
export const formatPrice = (amount: number) => euros.format(amount)

export type PriceProps = {
  /** Montant en euros. */
  amount: number
  /** price : simple. struck : barré. promo : avec ancien prix. from : « à partir de ». total : « Total ». */
  type?: 'price' | 'struck' | 'promo' | 'from' | 'total'
  /** Ancien prix, pour le type « promo ». */
  oldAmount?: number
  /** md : texte courant. lg : grand prix d'une fiche produit. */
  size?: 'md' | 'lg'
  className?: string
}

/** Prix au format français. */
export function Price({ amount, type = 'price', oldAmount, size = 'md', className }: PriceProps) {
  const main = size === 'lg' ? 'type-h2' : 'type-strong'
  return (
    <span className={cx('inline-flex items-center gap-sm whitespace-nowrap', className)}>
      {type === 'from' && <span className="type-small">à partir de</span>}
      {type === 'total' && <span className="type-strong">Total</span>}
      {type === 'struck' ? <s className={main}>{formatPrice(amount)}</s> : <span className={main}>{formatPrice(amount)}</span>}
      {type === 'promo' && oldAmount !== undefined && (
        <s className={size === 'lg' ? 'type-strong' : 'type-body'}>
          <span className="sr-only">Ancien prix : </span>
          {formatPrice(oldAmount)}
        </s>
      )}
    </span>
  )
}
