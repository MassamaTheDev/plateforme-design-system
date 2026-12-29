import { KpiCard } from '@pauglam/ui'

/** Trois tendances */
export function Trends() {
  return (
    <>
      <KpiCard label="Chiffre d'affaires" value="12 480 €" variation="+8,2 % vs mois dernier" trend="up" />
      <KpiCard label="Commandes" value="214" variation="-3,5 % vs mois dernier" trend="down" />
      <KpiCard label="Panier moyen" value="38 €" variation="Stable vs mois dernier" />
    </>
  )
}
