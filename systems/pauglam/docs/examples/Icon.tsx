import { Icon } from '@pauglam/ui'

/** Taille et couleur */
export function Sizes() {
  return (
    <>
      <Icon name="heart" size={16} />
      <Icon name="heart" />
      <Icon name="heart" size={32} className="text-brand" />
      <Icon name="heart-fill" size={48} className="text-pink-bubblegum" label="Favori" />
    </>
  )
}
