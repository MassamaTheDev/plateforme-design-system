import { Button, buttonClasses } from '@pauglam/ui'

/** Variantes */
export function Variants() {
  return (
    <>
      <Button>Ajouter au panier</Button>
      <Button variant="secondary">Notre histoire</Button>
      <Button variant="secondary-alt">Me prévenir</Button>
      <Button variant="mono">En savoir plus</Button>
    </>
  )
}

/** Tailles */
export function Sizes() {
  return (
    <>
      <Button size="xs">Appliquer</Button>
      <Button size="l">Appliquer</Button>
      <Button size="xl">Appliquer</Button>
    </>
  )
}

/** Avec icône, en attente, inactif */
export function States() {
  return (
    <>
      <Button leadingIcon="shop-bag">Ajouter au panier</Button>
      <Button trailingIcon="arrow-right" variant="secondary">Voir la boutique</Button>
      <Button loading>Paiement en cours</Button>
      <Button loading variant="secondary">Paiement en cours</Button>
      <Button disabled>Indisponible</Button>
      <Button disabled variant="secondary-alt">Indisponible</Button>
    </>
  )
}

/** En lien, ou sur un autre composant */
export function AsLink() {
  return (
    <>
      <Button href="#button">Lien simple</Button>
      {/* Avec Next.js : <Link href="/boutique" className={buttonClasses({ size: 'l' })}> */}
      <a href="#button" className={buttonClasses({ variant: 'mono' })}>
        Classes seules
      </a>
    </>
  )
}
