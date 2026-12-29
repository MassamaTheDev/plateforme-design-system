import { PaymentMethod, paymentProviders } from '@pauglam/ui'

/** Les 13 moyens de paiement */
export function All() {
  return paymentProviders.map((provider) => <PaymentMethod key={provider} provider={provider} />)
}
