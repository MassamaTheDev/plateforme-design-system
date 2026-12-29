import { TextBlock } from '@pauglam/ui'

/** Trois colonnes */
export function Columns() {
  return (
    <TextBlock
      columns={[
        { heading: 'Fait main', text: 'Chaque savon est coulé à la main en petite série.' },
        { heading: 'Ingrédients choisis', text: 'Des huiles végétales et des huiles essentielles.' },
        { heading: 'Zéro déchet', text: <p>Emballage recyclable. <a href="#textblock">Découvrez notre histoire</a>.</p> },
      ]}
    />
  )
}
