import { SectionTitle } from '@pauglam/ui'

/** Avec lien */
export function WithLink() {
  return (
    <SectionTitle
      title="Nos savons artisanaux"
      subtitle="Fabriqués à la main, avec des ingrédients naturels."
      link={{ label: 'Voir tout', href: '#sectiontitle' }}
      className="w-full"
    />
  )
}

/** Niveaux et alignement */
export function Levels() {
  return (
    <div className="flex w-full flex-col gap-xl">
      <SectionTitle level="h1" title="Niveau 1" subtitle="64 / 68 sur desktop, 40 / 44 sur mobile" />
      <SectionTitle level="h2" title="Niveau 2" />
      <SectionTitle level="h3" align="center" title="Niveau 3, centré" />
    </div>
  )
}
