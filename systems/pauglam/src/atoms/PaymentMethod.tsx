const files = import.meta.glob<string>('../assets/payments/*.svg', { eager: true, query: '?url', import: 'default' })

const names = {
  'apple-pay': 'Apple Pay',
  'google-pay': 'Google Pay',
  paypal: 'PayPal',
  visa: 'Visa',
  mastercard: 'Mastercard',
  klarna: 'Klarna',
  stripe: 'Stripe',
  amex: 'American Express',
  'amazon-pay': 'Amazon Pay',
  'bitcoin-cash': 'Bitcoin Cash',
  jcb: 'JCB',
  unionpay: 'UnionPay',
  venmo: 'Venmo',
}

export type PaymentProvider = keyof typeof names

export const paymentProviders = Object.keys(names) as PaymentProvider[]

export type PaymentMethodProps = {
  /** Moyen de paiement. */
  provider: PaymentProvider
  className?: string
}

/** Logo d'un moyen de paiement, 72 x 40 px. */
export function PaymentMethod({ provider, className }: PaymentMethodProps) {
  return <img src={files[`../assets/payments/${provider}.svg`]} alt={names[provider]} width={72} height={40} className={className} />
}
