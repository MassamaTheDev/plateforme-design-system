import { Bullet } from '@pauglam/ui'

/** Trois marqueurs */
export function Markers() {
  return (
    <ul className="flex flex-col gap-sm">
      <Bullet>Savonnerie artisanale en petite série</Bullet>
      <Bullet marker="check">Huiles végétales biologiques</Bullet>
      <Bullet marker="icon" icon="gift">Emballage cadeau offert</Bullet>
    </ul>
  )
}
